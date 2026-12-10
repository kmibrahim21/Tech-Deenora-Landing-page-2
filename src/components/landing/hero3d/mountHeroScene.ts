import type * as THREE_NS from 'three';
import {
  createFloatingProps,
  createProceduralCharacter,
  createStudioBackdropSet,
  type FloatingPropId,
} from './props';
import { createDeenoraTextTexture } from './textures';

type ThreeModule = typeof THREE_NS;
type RoomEnvironmentModule = typeof import('three/addons/environments/RoomEnvironment.js');
type GLTFLoaderModule = typeof import('three/addons/loaders/GLTFLoader.js');

const importExternalModule = <T,>(specifier: string): Promise<T> =>
  import(/* @vite-ignore */ specifier) as Promise<T>;

export interface MountHeroSceneOptions {
  canvas: HTMLCanvasElement;
  heroSection: HTMLElement;
  stageSlot?: HTMLElement | null;
  reducedMotion?: boolean;
  getPropElements?: () => Partial<Record<FloatingPropId, HTMLElement | null>>;
}

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function easeOutBounceSoft(t: number): number {
  if (t < 0.72) {
    const u = t / 0.72;
    return u * u;
  }
  const u = (t - 0.72) / 0.28;
  return 1 - Math.sin(u * Math.PI) * 0.08;
}

function disposeObjectTree(root: THREE_NS.Object3D) {
  const mapKeys = [
    'map',
    'normalMap',
    'roughnessMap',
    'metalnessMap',
    'aoMap',
    'emissiveMap',
    'alphaMap',
    'bumpMap',
    'envMap',
  ] as const;

  root.traverse((obj) => {
    const mesh = obj as THREE_NS.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (mat) {
      const materials = Array.isArray(mat) ? mat : [mat];
      for (const m of materials) {
        const record = m as unknown as Record<string, unknown>;
        for (const key of mapKeys) {
          const tex = record[key];
          if (tex && typeof (tex as THREE_NS.Texture).dispose === 'function') {
            (tex as THREE_NS.Texture).dispose();
          }
        }
        m.dispose();
      }
    }
  });
}

async function tryLoadCharacterGlb(
  signal: AbortSignal
): Promise<{
  scene: THREE_NS.Group;
  animations: THREE_NS.AnimationClip[];
} | null> {
  try {
    const res = await fetch('/models/character.glb', { signal });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('text/html')) return null;

    const buffer = await res.arrayBuffer();
    if (buffer.byteLength < 12) return null;
    const magic = new DataView(buffer).getUint32(0, true);
    if (magic !== 0x46546c67) return null;

    const { GLTFLoader } = await importExternalModule<GLTFLoaderModule>(
      'three/addons/loaders/GLTFLoader.js'
    );
    const loader = new GLTFLoader();
    return await new Promise((resolve) => {
      loader.parse(
        buffer,
        '/models/',
        (gltf) => {
          resolve({ scene: gltf.scene, animations: gltf.animations ?? [] });
        },
        () => resolve(null)
      );
    });
  } catch {
    return null;
  }
}

export async function mountHeroScene({
  canvas,
  heroSection,
  stageSlot,
  reducedMotion = false,
  getPropElements,
}: MountHeroSceneOptions): Promise<() => void> {
  const abortController = new AbortController();
  let disposed = false;

  const [THREE, { RoomEnvironment }] = await Promise.all([
    importExternalModule<ThreeModule>('three'),
    importExternalModule<RoomEnvironmentModule>(
      'three/addons/environments/RoomEnvironment.js'
    ),
  ]);

  if (disposed || abortController.signal.aborted) {
    return () => {};
  }

  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Procedural studio IBL for rich 3D reflections on glasses, laptop metal, arch, and skin
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(envRoom, 0.04);
  scene.environment = envRenderTarget.texture;
  pmremGenerator.dispose();
  if (typeof (envRoom as unknown as { dispose?: () => void }).dispose === 'function') {
    (envRoom as unknown as { dispose: () => void }).dispose();
  }

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  const FOV_DEG = 38;
  const TAN_HALF_FOV = Math.tan(((FOV_DEG * Math.PI) / 180) / 2);

  const initialWidth = heroSection.clientWidth || window.innerWidth;
  const initialHeight = heroSection.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(
    FOV_DEG,
    initialWidth / Math.max(initialHeight, 1),
    0.1,
    120
  );

  // Stage centered cleanly around origin (y shifted so character chest sits at y = 0)
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, -1.85, 0);
  scene.add(stageGroup);

  const baseTarget = new THREE.Vector3(0, 0, 0);
  const baseCameraPos = new THREE.Vector3(0, 0.45, 9.6);

  // Pixar 3-point + studio bounce lighting rig for deep 3D sculpting
  const ambientLight = new THREE.AmbientLight(0xe3f2fd, 0.42);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xf0f9ff, 0x0a3d91, 0.95);
  hemiLight.position.set(0, 10, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.35);
  keyLight.position.set(4.8, 7.6, 6.4);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 24;
  keyLight.shadow.camera.left = -4.2;
  keyLight.shadow.camera.right = 4.2;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -3.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);

  const blueRimLight = new THREE.DirectionalLight(0x38bdf8, 2.65);
  blueRimLight.position.set(-5.8, 3.8, -4.6);
  scene.add(blueRimLight);

  const fillBounceLight = new THREE.DirectionalLight(0xbfdbfe, 0.85);
  fillBounceLight.position.set(-3.2, -1.4, 5.2);
  scene.add(fillBounceLight);

  // Studio Pedestal & Architectural Backdrop
  const { pedestalGroup, backdropGroup, pedestalTopY } = createStudioBackdropSet(THREE);
  stageGroup.add(backdropGroup);
  stageGroup.add(pedestalGroup);

  // Giant volumetric 3D "Deenora" text placed BEHIND the character (6 layered glossy slices for real 3D thickness!)
  const textGroup = new THREE.Group();
  textGroup.position.set(0, 2.24, -1.68);
  textGroup.scale.setScalar(reducedMotion ? 1 : 0.01);
  stageGroup.add(textGroup);

  const textTex = createDeenoraTextTexture(THREE, maxAnisotropy);
  const textPlaneGeo = new THREE.PlaneGeometry(7.2, 1.8);

  const extrudeSlices = 5;
  for (let i = extrudeSlices; i >= 1; i--) {
    const t = i / extrudeSlices;
    const sliceMat = new THREE.MeshBasicMaterial({
      map: textTex,
      color: i === extrudeSlices ? 0x072b6b : i > 2 ? 0x0a3d91 : 0x1e88e5,
      transparent: true,
      opacity: 0.42 - t * 0.14,
      depthWrite: false,
    });
    const sliceMesh = new THREE.Mesh(textPlaneGeo, sliceMat);
    sliceMesh.position.z = -i * 0.042;
    textGroup.add(sliceMesh);
  }

  const textFrontMat = new THREE.MeshPhysicalMaterial({
    map: textTex,
    color: 0xe3f2fd,
    emissive: 0x1e88e5,
    emissiveIntensity: 0.24,
    roughness: 0.12,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  const textFrontPlane = new THREE.Mesh(textPlaneGeo, textFrontMat);
  textGroup.add(textFrontPlane);

  // Character Container (drops smoothly onto pedestalTopY)
  const characterContainer = new THREE.Group();
  const characterDropOffset = 3.0;
  characterContainer.position.set(
    0,
    reducedMotion ? pedestalTopY : pedestalTopY + characterDropOffset,
    0.02
  );
  stageGroup.add(characterContainer);

  const proceduralRig = createProceduralCharacter(THREE, maxAnisotropy);
  characterContainer.add(proceduralRig.root);

  let mixer: THREE_NS.AnimationMixer | null = null;
  let usingExternalGlb = false;

  void tryLoadCharacterGlb(abortController.signal).then((gltfData) => {
    if (disposed || !gltfData) return;

    const loadedRoot = gltfData.scene;
    loadedRoot.traverse((child) => {
      const m = child as THREE_NS.Mesh;
      if (m.isMesh) {
        m.castShadow = !isSoftwareGl;
        m.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(loadedRoot);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const targetScale = 1.95 / maxDim;
    loadedRoot.scale.setScalar(targetScale);
    loadedRoot.position.set(
      -center.x * targetScale,
      -box.min.y * targetScale,
      -center.z * targetScale
    );

    characterContainer.remove(proceduralRig.root);
    disposeObjectTree(proceduralRig.root);
    characterContainer.add(loadedRoot);
    usingExternalGlb = true;

    if (gltfData.animations.length > 0) {
      mixer = new THREE.AnimationMixer(loadedRoot);
      for (const clip of gltfData.animations) {
        mixer.clipAction(clip).play();
      }
    }
  });

  // Floating small 3D elements (Student ID Card, Megaphone, Chart, Phone)
  const floatingProps = createFloatingProps(THREE, maxAnisotropy);
  for (const prop of floatingProps) {
    prop.group.position.copy(prop.basePos);
    prop.group.rotation.copy(prop.baseRot);
    stageGroup.add(prop.group);
  }

  // Track hero & stageSlot bounds for pixel-accurate framing on BOTH desktop and mobile
  let heroWidth = initialWidth;
  let heroHeight = initialHeight;
  let slotBounds = { left: 0, top: 0, width: initialWidth, height: initialHeight };

  const updateStageFraming = () => {
    const heroRect = heroSection.getBoundingClientRect();
    const w = Math.max(heroSection.clientWidth || heroRect.width || window.innerWidth, 1);
    const h = Math.max(heroSection.clientHeight || heroRect.height || window.innerHeight, 1);
    heroWidth = w;
    heroHeight = h;

    renderer.setSize(w, h, false);
    const maxDpr = w < 768 ? 1.75 : 2;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr)
    );

    camera.aspect = w / h;

    if (stageSlot) {
      const slotRect = stageSlot.getBoundingClientRect();
      if (slotRect.width > 40 && slotRect.height > 40) {
        const left = slotRect.left - heroRect.left;
        const top = slotRect.top - heroRect.top;
        slotBounds = {
          left,
          top,
          width: slotRect.width,
          height: slotRect.height,
        };

        const slotCenterX = left + slotRect.width / 2;
        const slotCenterY = top + slotRect.height / 2;

        // Shift projection frustum so the 3D scene centers inside stageSlot seamlessly
        camera.setViewOffset(
          w,
          h,
          w / 2 - slotCenterX,
          h / 2 - slotCenterY,
          w,
          h
        );

        // Fit entire stage cleanly inside stageSlot (works identically on 360px mobile & 1440px desktop!)
        const isNarrow = w < 768;
        const targetWorldWidth = isNarrow ? 5.1 : 5.45;
        const targetWorldHeight = isNarrow ? 4.35 : 4.25;
        const distH = (targetWorldHeight * h) / (2 * slotRect.height * TAN_HALF_FOV);
        const distW = (targetWorldWidth * h) / (2 * slotRect.width * TAN_HALF_FOV);
        const fitDist = Math.max(distH, distW, 7.6);

        baseCameraPos.set(0, 0.38, fitDist);
        baseTarget.set(0, 0.08, 0);
        camera.updateProjectionMatrix();
        return;
      }
    }

    camera.clearViewOffset();
    slotBounds = { left: 0, top: 0, width: w, height: h };
    if (w >= 1024) {
      stageGroup.position.set(1.8, -1.85, 0);
      baseCameraPos.set(0, 0.42, 9.4);
    } else {
      stageGroup.position.set(0, -1.85, 0);
      baseCameraPos.set(0, 0.42, 11.4);
    }
    camera.updateProjectionMatrix();
  };

  updateStageFraming();

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // Subtle camera parallax (max 8 degrees) for mouse & touch
  const MAX_PARALLAX_RAD = (8 * Math.PI) / 180;
  let targetNormX = 0;
  let targetNormY = 0;
  let currentAngleY = 0;
  let currentAngleX = 0;

  const updatePointerTarget = (clientX: number, clientY: number) => {
    const rect = heroSection.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    targetNormX = THREE.MathUtils.clamp(nx, -1, 1);
    targetNormY = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const onPointerMove = (e: PointerEvent) => {
    updatePointerTarget(e.clientX, e.clientY);
  };
  const onTouchMove = (e: TouchEvent) => {
    if (e.touches[0]) {
      updatePointerTarget(e.touches[0].clientX, e.touches[0].clientY);
    }
  };
  const onPointerLeave = () => {
    targetNormX = 0;
    targetNormY = 0;
  };

  heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
  heroSection.addEventListener('touchmove', onTouchMove, { passive: true });
  heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });

  const handleResize = () => {
    updateStageFraming();
  };
  window.addEventListener('resize', handleResize);
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
  resizeObserver?.observe(heroSection);
  if (stageSlot) {
    resizeObserver?.observe(stageSlot);
  }

  // Reusable zero-GC scratch vectors
  const _offsetVec = new THREE.Vector3();
  const _projPos = new THREE.Vector3();

  let isHeroVisible = true;
  let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
  let animFrameId = 0;
  let lastTimestamp = performance.now();
  let elapsedSim = reducedMotion ? 2.0 : 0;

  const projectPropBadges = () => {
    const map = getPropElements?.();
    if (!map) return;

    const padX = heroWidth < 640 ? 64 : 84;
    const minX = Math.max(padX, slotBounds.left + 44);
    const maxX = Math.min(heroWidth - padX, slotBounds.left + slotBounds.width - 44);
    const minY = Math.max(46, slotBounds.top + 38);
    const maxY = Math.min(heroHeight - 20, slotBounds.top + slotBounds.height - 12);

    for (const prop of floatingProps) {
      if (!prop.id) continue;
      const el = map[prop.id];
      if (!el) continue;

      _projPos.set(0, prop.labelOffsetY ?? 0.45, 0);
      prop.group.localToWorld(_projPos);
      _projPos.project(camera);

      const rawX = (_projPos.x * 0.5 + 0.5) * heroWidth;
      const rawY = (-_projPos.y * 0.5 + 0.5) * heroHeight;

      const clampedX = Math.max(minX, Math.min(maxX, rawX));
      const clampedY = Math.max(minY, Math.min(maxY, rawY));

      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.style.opacity = '1';
    }
  };

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      animFrameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        animFrameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        animFrameId = window.setTimeout(cb, 80);
      }
    };
    animFrameId = window.setTimeout(poll, 5);
  };

  const renderFrame = (now: number) => {
    if (disposed || !isHeroVisible || !isTabVisible) {
      animFrameId = 0;
      return;
    }

    const rawDelta = Math.min((now - lastTimestamp) / 1000, 0.05);
    lastTimestamp = now;
    if (!reducedMotion) {
      elapsedSim += rawDelta;
    }

    // 1. Entry: "Deenora" 3D wordmark scales in (0..0.75s)
    const textProgress = reducedMotion ? 1 : Math.min(elapsedSim / 0.75, 1);
    const textScale = easeOutBack(textProgress);
    textGroup.scale.setScalar(Math.max(0.01, textScale));

    // 2. Entry: Character drops onto pedestal (0.35s..1.20s)
    const dropProgress = reducedMotion
      ? 1
      : THREE.MathUtils.clamp((elapsedSim - 0.35) / 0.85, 0, 1);
    const dropFactor = easeOutBounceSoft(dropProgress);
    characterContainer.position.y =
      pedestalTopY + characterDropOffset * (1 - dropFactor);

    if (!reducedMotion && dropProgress > 0.68 && dropProgress < 1) {
      const impact = Math.sin(((dropProgress - 0.68) / 0.32) * Math.PI);
      characterContainer.scale.set(
        1 + impact * 0.05,
        1 - impact * 0.07,
        1 + impact * 0.05
      );
    } else {
      characterContainer.scale.set(1, 1, 1);
    }

    // 3. Character animation (GLB AnimationMixer or Procedural 6s laptop toss loop)
    if (usingExternalGlb && mixer) {
      if (!reducedMotion) mixer.update(rawDelta);
    } else {
      const loopTime = reducedMotion ? 0 : Math.max(0, elapsedSim - 0.9);
      proceduralRig.updateAnimation(loopTime);
    }

    // 4. Floating 3D props bobbing gently
    for (const prop of floatingProps) {
      const wave = reducedMotion ? 0 : Math.sin(elapsedSim * prop.speed + prop.phase);
      prop.group.position.set(
        prop.basePos.x,
        prop.basePos.y + wave * prop.ampY,
        prop.basePos.z
      );
      prop.group.rotation.set(
        prop.baseRot.x +
          (reducedMotion ? 0 : Math.cos(elapsedSim * 0.9 + prop.phase) * prop.rotAmp * 0.5),
        prop.baseRot.y + wave * prop.rotAmp,
        prop.baseRot.z +
          (reducedMotion ? 0 : Math.sin(elapsedSim * 0.8 + prop.phase) * prop.rotAmp * 0.4)
      );
    }

    // 5. Smooth damped camera parallax (max 8 degrees)
    const goalAngleY = reducedMotion ? 0 : targetNormX * MAX_PARALLAX_RAD;
    const goalAngleX = reducedMotion ? 0 : -targetNormY * (MAX_PARALLAX_RAD * 0.65);
    currentAngleY = THREE.MathUtils.damp(currentAngleY, goalAngleY, 5.5, rawDelta);
    currentAngleX = THREE.MathUtils.damp(currentAngleX, goalAngleX, 5.5, rawDelta);

    _offsetVec.copy(baseCameraPos).sub(baseTarget);
    const radius = _offsetVec.length();
    camera.position.set(
      baseTarget.x + Math.sin(currentAngleY) * radius,
      baseTarget.y + _offsetVec.y + Math.sin(currentAngleX) * (radius * 0.42),
      baseTarget.z + Math.cos(currentAngleY) * radius
    );
    camera.lookAt(baseTarget);

    scene.updateMatrixWorld(true);
    renderer.render(scene, camera);
    projectPropBadges();

    if (reducedMotion) {
      animFrameId = 0;
      return;
    }

    if (isSoftwareGl) {
      afterDraw(() => renderFrame(performance.now()));
    } else {
      animFrameId = requestAnimationFrame(renderFrame);
    }
  };

  const startLoop = () => {
    if (disposed || animFrameId !== 0 || !isHeroVisible || !isTabVisible) return;
    lastTimestamp = performance.now();
    if (isSoftwareGl || reducedMotion) {
      renderFrame(lastTimestamp);
    } else {
      animFrameId = requestAnimationFrame(renderFrame);
    }
  };

  const stopLoop = () => {
    if (animFrameId !== 0) {
      cancelAnimationFrame(animFrameId);
      clearTimeout(animFrameId);
      animFrameId = 0;
    }
  };

  const intersectionObserver =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            const visible = Boolean(entries[0]?.isIntersecting);
            isHeroVisible = visible;
            if (visible) startLoop();
            else stopLoop();
          },
          { threshold: 0.04 }
        )
      : null;
  intersectionObserver?.observe(heroSection);

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    if (isTabVisible && isHeroVisible) startLoop();
    else stopLoop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  startLoop();

  return () => {
    disposed = true;
    abortController.abort();
    stopLoop();

    intersectionObserver?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    heroSection.removeEventListener('pointermove', onPointerMove);
    heroSection.removeEventListener('touchmove', onTouchMove);
    heroSection.removeEventListener('pointerleave', onPointerLeave);

    if (mixer) {
      mixer.stopAllAction();
      mixer = null;
    }

    disposeObjectTree(scene);
    envRenderTarget.dispose();
    scene.environment = null;
    renderer.dispose();
  };
}
