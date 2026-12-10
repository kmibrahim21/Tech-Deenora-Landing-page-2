import type * as THREE_NS from 'three';
import {
  createContactShadowTexture,
  createFabricBumpTexture,
} from '../hero3d/textures';
import {
  createExamSheetTexture,
  createLedgerTexture,
  createMonitorScreenTextures,
  createNoticeBoardTexture,
} from './deskTextures';

type ThreeModule = typeof THREE_NS;
type RoomEnvironmentModule = typeof import('three/addons/environments/RoomEnvironment.js');

const importExternalModule = <T,>(specifier: string): Promise<T> =>
  import(/* @vite-ignore */ specifier) as Promise<T>;

export type DeskTaskStage = 0 | 1 | 2; // 0 = Calling Students, 1 = Accounts/Fees, 2 = Adding Exams

export interface MountCampusDeskOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  reducedMotion?: boolean;
  getForcedStage: () => DeskTaskStage | null;
  onActiveStageChange?: (stage: DeskTaskStage) => void;
  getCalloutElement?: () => HTMLElement | null;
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

function createRoundedBoxShape(w: number, h: number, r: number, THREE: ThreeModule) {
  const hw = w / 2;
  const hh = h / 2;
  const radius = Math.min(r, hw, hh);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + radius, -hh);
  shape.lineTo(hw - radius, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  shape.lineTo(hw, hh - radius);
  shape.quadraticCurveTo(hw, hh, hw - radius, hh);
  shape.lineTo(-hw + radius, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  shape.lineTo(-hw, -hh + radius);
  shape.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);
  return shape;
}

function createTaperedLimb(
  THREE: ThreeModule,
  rTop: number,
  rBottom: number,
  length: number,
  radialSegments = 18
): THREE_NS.LatheGeometry {
  const pts: THREE_NS.Vector2[] = [];
  const capSteps = 5;
  for (let i = 0; i <= capSteps; i++) {
    const theta = (i / capSteps) * (Math.PI / 2);
    pts.push(
      new THREE.Vector2(Math.sin(theta) * rBottom, -length - Math.cos(theta) * rBottom)
    );
  }
  for (let i = 1; i < 4; i++) {
    const t = i / 4;
    const y = -length * (1 - t);
    const r = rBottom + (rTop - rBottom) * t + Math.sin(t * Math.PI) * 0.006;
    pts.push(new THREE.Vector2(r, y));
  }
  for (let i = 0; i <= capSteps; i++) {
    const theta = (i / capSteps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.cos(theta) * rTop, Math.sin(theta) * rTop));
  }
  return new THREE.LatheGeometry(pts, radialSegments);
}

function createSimpleSculptedHand(
  THREE: ThreeModule,
  skinMat: THREE_NS.Material,
  side: 'left' | 'right'
): THREE_NS.Group {
  const sign = side === 'right' ? 1 : -1;
  const hand = new THREE.Group();

  const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), skinMat);
  hand.add(wrist);

  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 14), skinMat);
  palm.scale.set(1.05, 1.1, 0.56);
  palm.position.set(0, -0.064, 0.005);
  palm.castShadow = true;
  hand.add(palm);

  for (let i = 0; i < 4; i++) {
    const fx = (-0.036 + i * 0.024) * sign;
    const f = new THREE.Mesh(
      createTaperedLimb(THREE, 0.014, 0.011, 0.055, 10),
      skinMat
    );
    f.position.set(fx, -0.115, 0.006);
    f.rotation.x = 0.55;
    hand.add(f);
  }

  const thumb = new THREE.Mesh(
    createTaperedLimb(THREE, 0.016, 0.013, 0.048, 10),
    skinMat
  );
  thumb.position.set(-0.052 * sign, -0.055, 0.018);
  thumb.rotation.set(0.35, 0, -0.5 * sign);
  hand.add(thumb);

  return hand;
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
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = mesh.material;
    if (mat) {
      const mats = Array.isArray(mat) ? mat : [mat];
      for (const m of mats) {
        const rec = m as unknown as Record<string, unknown>;
        for (const k of mapKeys) {
          const tex = rec[k];
          if (tex && typeof (tex as THREE_NS.Texture).dispose === 'function') {
            (tex as THREE_NS.Texture).dispose();
          }
        }
        m.dispose();
      }
    }
  });
}

export async function mountCampusDeskScene({
  canvas,
  container,
  reducedMotion = false,
  getForcedStage,
  onActiveStageChange,
  getCalloutElement,
}: MountCampusDeskOptions): Promise<() => void> {
  let disposed = false;

  const [THREE, { RoomEnvironment }] = await Promise.all([
    importExternalModule<ThreeModule>('three'),
    importExternalModule<RoomEnvironmentModule>(
      'three/addons/environments/RoomEnvironment.js'
    ),
  ]);

  if (disposed) return () => {};

  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(envRoom, 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();
  if (typeof (envRoom as unknown as { dispose?: () => void }).dispose === 'function') {
    (envRoom as unknown as { dispose: () => void }).dispose();
  }

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const fabricBump = createFabricBumpTexture(THREE);

  // Camera framed cleanly on the 3D campus desk diorama
  const initW = Math.max(container.clientWidth, 1);
  const initH = Math.max(container.clientHeight, 1);
  const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 80);
  const baseTarget = new THREE.Vector3(0, 1.32, 0.05);
  const baseCameraPos = new THREE.Vector3(0.35, 2.55, 6.25);

  // Studio 3-point warm/cool lighting
  scene.add(new THREE.AmbientLight(0xe3f2fd, 0.48));
  const hemi = new THREE.HemisphereLight(0xf8fbff, 0x0a3d91, 0.92);
  hemi.position.set(0, 8, 0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.25);
  keyLight.position.set(4.2, 7.2, 5.6);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -3.8;
  keyLight.shadow.camera.right = 3.8;
  keyLight.shadow.camera.top = 4.2;
  keyLight.shadow.camera.bottom = -1.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);

  const blueRim = new THREE.DirectionalLight(0x38bdf8, 2.2);
  blueRim.position.set(-4.8, 3.6, -3.5);
  scene.add(blueRim);

  const stage = new THREE.Group();
  scene.add(stage);

  // =========================================================
  // 1. CAMPUS STUDIO DIORAMA FLOOR + ARCHED WALL + NOTICEBOARD
  // =========================================================
  const floorTex = createContactShadowTexture(THREE);
  const floorShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 4.4),
    new THREE.MeshBasicMaterial({
      map: floorTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    })
  );
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = 0.01;
  stage.add(floorShadow);

  const platformShape = createRoundedBoxShape(4.4, 3.0, 0.45, THREE);
  const platformGeo = new THREE.ExtrudeGeometry(platformShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  platformGeo.rotateX(Math.PI / 2);
  platformGeo.center();
  const platformMesh = new THREE.Mesh(
    platformGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0xe3f2fd,
      roughness: 0.46,
      metalness: 0.04,
      clearcoat: 0.16,
    })
  );
  platformMesh.position.set(0, 0.09, -0.05);
  platformMesh.receiveShadow = true;
  stage.add(platformMesh);

  // Back wall backdrop panel (rounded arch institutional wall)
  const wallShape = createRoundedBoxShape(4.1, 2.75, 0.28, THREE);
  const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  wallGeo.center();
  const backWall = new THREE.Mesh(
    wallGeo,
    new THREE.MeshStandardMaterial({
      color: 0x164ca8,
      roughness: 0.56,
      metalness: 0.08,
    })
  );
  backWall.position.set(0, 1.54, -1.35);
  backWall.receiveShadow = true;
  stage.add(backWall);

  // Campus Notice Board on the left-back wall
  const boardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.54, 0.98, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xe3f2fd, roughness: 0.3, metalness: 0.2 })
  );
  boardFrame.position.set(-0.98, 2.08, -1.24);
  boardFrame.castShadow = true;
  stage.add(boardFrame);

  const boardTex = createNoticeBoardTexture(THREE, maxAnisotropy);
  const boardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.86),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.35 })
  );
  boardFace.position.set(-0.98, 2.08, -1.2);
  stage.add(boardFace);

  // Campus Bookshelf on right-back wall (colorful books + miniature globe)
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.4 });
  const shelfPlank = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.28), shelfMat);
  shelfPlank.position.set(1.15, 1.88, -1.16);
  shelfPlank.castShadow = true;
  stage.add(shelfPlank);

  const bookColors = [0x1e88e5, 0x0a3d91, 0x38bdf8, 0x10b981, 0x6366f1];
  bookColors.forEach((col, i) => {
    const h = 0.28 + (i % 3) * 0.05;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, h, 0.2),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 })
    );
    book.position.set(0.72 + i * 0.1, 1.915 + h / 2, -1.16);
    book.castShadow = true;
    stage.add(book);
  });

  // Mini academic globe beside the books
  const globeStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.09, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.7 })
  );
  globeStand.position.set(1.48, 1.95, -1.16);
  stage.add(globeStand);

  const globeBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 22, 16),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 0.85,
    })
  );
  globeBall.position.set(1.48, 2.13, -1.16);
  globeBall.castShadow = true;
  stage.add(globeBall);

  // =========================================================
  // 2. MODERN INSTITUTION OFFICE DESK & ERGONOMIC CHAIR
  // =========================================================
  const deskTopY = 1.04;
  const deskShape = createRoundedBoxShape(3.05, 1.24, 0.12, THREE);
  const deskGeo = new THREE.ExtrudeGeometry(deskShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.018,
    bevelSegments: 3,
  });
  deskGeo.rotateX(Math.PI / 2);
  deskGeo.center();
  const deskTop = new THREE.Mesh(
    deskGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0xf8fbff,
      roughness: 0.34,
      metalness: 0.05,
      clearcoat: 0.28,
    })
  );
  deskTop.position.set(0, deskTopY - 0.05, 0.28);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  stage.add(deskTop);

  const legMat = new THREE.MeshStandardMaterial({
    color: 0x0b2559,
    roughness: 0.32,
    metalness: 0.58,
  });
  for (const lx of [-1.32, 1.32]) {
    for (const lz of [-0.2, 0.72]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.84, 14), legMat);
      leg.position.set(lx, 0.56, lz);
      leg.castShadow = true;
      stage.add(leg);
    }
  }

  // Desk mat
  const matMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.012, 0.52),
    new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.78 })
  );
  matMesh.position.set(-0.02, deskTopY + 0.008, 0.16);
  matMesh.receiveShadow = true;
  stage.add(matMesh);

  // Swivel Chair behind the desk
  const chairMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f2b66,
    roughness: 0.65,
    sheen: 0.45,
    bumpMap: fabricBump,
    bumpScale: 0.006,
  });
  const chairSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.36, 0.1, 24), chairMat);
  chairSeat.position.set(0, 0.72, -0.58);
  stage.add(chairSeat);

  const chairBackShape = createRoundedBoxShape(0.68, 0.82, 0.18, THREE);
  const chairBackGeo = new THREE.ExtrudeGeometry(chairBackShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  chairBackGeo.center();
  const chairBack = new THREE.Mesh(chairBackGeo, chairMat);
  chairBack.position.set(0, 1.24, -0.88);
  chairBack.rotation.x = -0.08;
  chairBack.castShadow = true;
  stage.add(chairBack);

  const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.54, 14), legMat);
  chairStem.position.set(0, 0.42, -0.58);
  stage.add(chairStem);

  // =========================================================
  // 3. REALISTIC PIXAR INSTITUTION ADMINISTRATOR CHARACTER
  // =========================================================
  const charRoot = new THREE.Group();
  charRoot.position.set(0, 0.76, -0.52);
  stage.add(charRoot);

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xf2be9b,
    roughness: 0.46,
    sheen: 0.3,
    sheenColor: new THREE.Color(0xffd6ba),
  });
  const shirtMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.62,
    sheen: 0.45,
    bumpMap: fabricBump,
    bumpScale: 0.005,
  });
  const vestMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a3d91,
    roughness: 0.74,
    sheen: 0.52,
    sheenColor: new THREE.Color(0x60a5fa),
    bumpMap: fabricBump,
    bumpScale: 0.007,
  });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x161d2e, roughness: 0.5 });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.2,
    metalness: 0.82,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.06,
    clearcoat: 1,
    transparent: true,
    opacity: 0.24,
  });

  // Seated torso (smart navy vest over crisp white collared shirt)
  const torso = new THREE.Group();
  torso.position.set(0, 0.06, 0);
  charRoot.add(torso);

  const torsoPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0.02),
    new THREE.Vector2(0.27, 0.28),
    new THREE.Vector2(0.295, 0.52),
    new THREE.Vector2(0.25, 0.64),
    new THREE.Vector2(0.11, 0.68),
    new THREE.Vector2(0, 0.68),
  ];
  const chestMesh = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 32), vestMat);
  chestMesh.scale.set(1.08, 1.0, 0.8);
  chestMesh.castShadow = true;
  torso.add(chestMesh);

  // Crisp white shirt collar + sky-blue tie
  const shirtCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.118, 0.026, 12, 26),
    shirtMat
  );
  shirtCollar.rotation.x = Math.PI / 2 + 0.1;
  shirtCollar.position.set(0, 0.66, 0.02);
  torso.add(shirtCollar);

  const tieMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.048, 0.26, 4),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.42 })
  );
  tieMesh.rotation.z = Math.PI;
  tieMesh.rotation.y = Math.PI / 4;
  tieMesh.position.set(0, 0.47, 0.23);
  torso.add(tieMesh);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.102, 0.17, 20), skinMat);
  neck.position.set(0, 0.72, 0.015);
  torso.add(neck);

  // Sculpted Pixar Head
  const head = new THREE.Group();
  head.position.set(0, 0.98, 0.03);
  torso.add(head);

  const headProfile = [
    new THREE.Vector2(0, -0.23),
    new THREE.Vector2(0.11, -0.22),
    new THREE.Vector2(0.205, -0.165),
    new THREE.Vector2(0.268, -0.06),
    new THREE.Vector2(0.285, 0.05),
    new THREE.Vector2(0.275, 0.17),
    new THREE.Vector2(0.21, 0.265),
    new THREE.Vector2(0, 0.32),
  ];
  const cranium = new THREE.Mesh(new THREE.LatheGeometry(headProfile, 32), skinMat);
  cranium.scale.set(0.97, 1.0, 0.95);
  cranium.castShadow = true;
  head.add(cranium);

  // Smart sculpted hair / neat administrator cap
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.292, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCrown.position.set(0, 0.06, -0.02);
  hairCrown.rotation.x = -0.14;
  hairCrown.castShadow = true;
  head.add(hairCrown);

  const hairQuiff = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 14), hairMat);
  hairQuiff.scale.set(1.45, 0.7, 0.95);
  hairQuiff.position.set(-0.04, 0.26, 0.15);
  head.add(hairQuiff);

  // Ears, eyes, brows, nose, warm smile, round glasses
  const scleraMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 1 });
  const irisMat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.12, clearcoat: 1 });
  const whiteBasic = new THREE.MeshBasicMaterial({ color: 0xffffff });

  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.064, 14, 14), skinMat);
    ear.scale.set(0.62, 1.05, 0.82);
    ear.position.set(s * 0.275, 0.005, -0.01);
    head.add(ear);

    const eye = new THREE.Group();
    eye.position.set(s * 0.095, 0.04, 0.236);
    eye.rotation.y = s * 0.14;
    const sc = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 14), scleraMat);
    sc.scale.set(1, 1.06, 0.65);
    eye.add(sc);
    const ir = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), irisMat);
    ir.scale.set(1, 1.06, 0.55);
    ir.position.set(0, 0.002, 0.02);
    eye.add(ir);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), whiteBasic);
    glint.position.set(0.01, 0.012, 0.036);
    eye.add(glint);
    head.add(eye);

    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.045, 0.112, 0.255),
      new THREE.Vector3(s * 0.1, 0.126, 0.248),
      new THREE.Vector3(s * 0.15, 0.108, 0.22),
    ]);
    head.add(new THREE.Mesh(new THREE.TubeGeometry(browCurve, 10, 0.012, 8, false), hairMat));

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.011, 12, 28), glassesMat);
    rim.position.set(s * 0.1, 0.038, 0.268);
    rim.rotation.y = s * 0.14;
    head.add(rim);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.074, 24), lensMat);
    lens.position.set(s * 0.1, 0.038, 0.268);
    lens.rotation.y = s * 0.14;
    head.add(lens);
  }

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.043, 14, 14), skinMat);
  nose.scale.set(0.94, 1.05, 1.12);
  nose.position.set(0, -0.015, 0.28);
  head.add(nose);

  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.068, -0.1, 0.244),
    new THREE.Vector3(0, -0.126, 0.266),
    new THREE.Vector3(0.068, -0.1, 0.244),
  ]);
  head.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(smileCurve, 14, 0.01, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xc26e5c, roughness: 0.5 })
    )
  );

  // Hierarchical Articulated Arms (Zero Clipping!)
  const upperLen = 0.29;
  const foreLen = 0.27;

  // LEFT ARM
  const leftShoulder = new THREE.Group();
  leftShoulder.position.set(-0.3, 0.53, 0.02);
  torso.add(leftShoulder);

  const leftSleeve = new THREE.Mesh(createTaperedLimb(THREE, 0.088, 0.072, 0.24, 18), shirtMat);
  leftSleeve.castShadow = true;
  leftShoulder.add(leftSleeve);

  const leftUpper = new THREE.Mesh(createTaperedLimb(THREE, 0.066, 0.056, upperLen, 16), shirtMat);
  leftShoulder.add(leftUpper);

  const leftElbow = new THREE.Group();
  leftElbow.position.set(0, -upperLen, 0);
  leftShoulder.add(leftElbow);

  const leftForearm = new THREE.Mesh(createTaperedLimb(THREE, 0.058, 0.048, foreLen, 16), shirtMat);
  leftForearm.castShadow = true;
  leftElbow.add(leftForearm);

  const leftWrist = new THREE.Group();
  leftWrist.position.set(0, -foreLen, 0);
  leftElbow.add(leftWrist);
  leftWrist.add(createSimpleSculptedHand(THREE, skinMat, 'left'));

  // RIGHT ARM (performs Phone Call, Ledger/Calculator, and Exam Pen Writing!)
  const rightShoulder = new THREE.Group();
  rightShoulder.position.set(0.3, 0.53, 0.02);
  torso.add(rightShoulder);

  const rightSleeve = new THREE.Mesh(createTaperedLimb(THREE, 0.088, 0.072, 0.24, 18), shirtMat);
  rightSleeve.castShadow = true;
  rightShoulder.add(rightSleeve);

  const rightUpper = new THREE.Mesh(createTaperedLimb(THREE, 0.066, 0.056, upperLen, 16), shirtMat);
  rightShoulder.add(rightUpper);

  const rightElbow = new THREE.Group();
  rightElbow.position.set(0, -upperLen, 0);
  rightShoulder.add(rightElbow);

  const rightForearm = new THREE.Mesh(createTaperedLimb(THREE, 0.058, 0.048, foreLen, 16), shirtMat);
  rightForearm.castShadow = true;
  rightElbow.add(rightForearm);

  const rightWrist = new THREE.Group();
  rightWrist.position.set(0, -foreLen, 0);
  rightElbow.add(rightWrist);
  rightWrist.add(createSimpleSculptedHand(THREE, skinMat, 'right'));

  // Held Smartphone prop attached to right hand (visible while calling!)
  const heldPhone = new THREE.Group();
  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.21, 0.022),
    new THREE.MeshPhysicalMaterial({ color: 0x0a3d91, roughness: 0.2, metalness: 0.72, clearcoat: 0.8 })
  );
  const phoneGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.092, 0.185),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  phoneGlow.position.z = 0.013;
  heldPhone.add(phoneBody, phoneGlow);
  heldPhone.position.set(-0.02, -0.09, 0.04);
  heldPhone.rotation.set(0.15, -0.4, 0.15);
  rightWrist.add(heldPhone);

  // Expanding 3D Call Wave Rings radiating from the phone during Stage 0
  const callWavesGroup = new THREE.Group();
  callWavesGroup.position.set(0.06, -0.06, 0.05);
  const callWaveRings: THREE_NS.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.11 + i * 0.06, 0.01, 10, 28, Math.PI * 1.1),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.7,
      })
    );
    ring.rotation.z = -0.5;
    callWavesGroup.add(ring);
    callWaveRings.push(ring);
  }
  heldPhone.add(callWavesGroup);

  // Held Writing Pen attached to right hand (visible while adding exams in Stage 2!)
  const heldPen = new THREE.Group();
  const penShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: 0x1e88e5, roughness: 0.25, metalness: 0.6 })
  );
  const penTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.012, 0.04, 12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  penTip.rotation.x = Math.PI;
  penTip.position.y = -0.13;
  heldPen.add(penShaft, penTip);
  heldPen.position.set(0, -0.11, 0.05);
  heldPen.rotation.set(0.85, 0, -0.2);
  heldPen.visible = false;
  rightWrist.add(heldPen);

  // =========================================================
  // 4. INTERACTIVE DESK PROPS (COMPUTER + PHONE DOCK + ACCOUNTS LEDGER + EXAM CLIPBOARD)
  // =========================================================
  const screenTextures = createMonitorScreenTextures(THREE, maxAnisotropy);
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(-0.08, deskTopY, 0.56);
  monitorGroup.rotation.y = Math.PI; // Facing character slightly angled so camera sees crisp 3/4 side? Wait: face FRONT-ISH toward viewer so user clearly sees the live dashboard screen!
  monitorGroup.position.set(-0.62, deskTopY, 0.32);
  monitorGroup.rotation.y = 0.42;
  stage.add(monitorGroup);

  const standMetal = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.78,
  });
  const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.24), standMetal);
  monBase.position.y = 0.013;
  monitorGroup.add(monBase);

  const monNeck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.05), standMetal);
  monNeck.position.set(0, 0.14, -0.05);
  monitorGroup.add(monNeck);

  const monBezelShape = createRoundedBoxShape(0.96, 0.62, 0.04, THREE);
  const monBezelGeo = new THREE.ExtrudeGeometry(monBezelShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  monBezelGeo.center();
  const monBezel = new THREE.Mesh(
    monBezelGeo,
    new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.22, metalness: 0.5, clearcoat: 0.6 })
  );
  monBezel.position.set(0, 0.52, 0);
  monBezel.castShadow = true;
  monitorGroup.add(monBezel);

  const monitorScreenMat = new THREE.MeshStandardMaterial({
    map: screenTextures.call,
    emissive: 0x38bdf8,
    emissiveMap: screenTextures.call,
    emissiveIntensity: 0.35,
    roughness: 0.14,
  });
  const monScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.54), monitorScreenMat);
  monScreen.position.set(0, 0.52, 0.032);
  monitorGroup.add(monScreen);

  // Keyboard & Mouse on desk mat
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.022, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.15 })
  );
  keyboard.position.set(-0.08, deskTopY + 0.02, 0.14);
  keyboard.castShadow = true;
  stage.add(keyboard);

  // Desk Phone Stand (left-right prop for Stage 0)
  const deskPhoneStand = new THREE.Group();
  deskPhoneStand.position.set(0.42, deskTopY, 0.54);
  const standDock = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.05, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.35, metalness: 0.4 })
  );
  standDock.position.y = 0.025;
  deskPhoneStand.add(standDock);

  const dockedPhone = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.21, 0.022),
    new THREE.MeshPhysicalMaterial({ color: 0x1e88e5, roughness: 0.22, metalness: 0.65 })
  );
  dockedPhone.position.set(0, 0.13, 0);
  dockedPhone.rotation.x = -0.35;
  deskPhoneStand.add(dockedPhone);
  stage.add(deskPhoneStand);

  // PROP GROUP 2: Accounts Ledger Book + Calculator + Rising 3D Taka Coins (Stage 1)
  const accountsGroup = new THREE.Group();
  accountsGroup.position.set(0.06, deskTopY + 0.015, 0.48);
  stage.add(accountsGroup);

  const ledgerCover = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.024, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.55 })
  );
  ledgerCover.castShadow = true;
  accountsGroup.add(ledgerCover);

  const ledgerPages = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.34),
    new THREE.MeshStandardMaterial({
      map: createLedgerTexture(THREE, maxAnisotropy),
      roughness: 0.55,
    })
  );
  ledgerPages.rotation.x = -Math.PI / 2;
  ledgerPages.position.y = 0.014;
  accountsGroup.add(ledgerPages);

  // Floating golden/emerald 3D coins rising above ledger during Stage 1
  const coinMat = new THREE.MeshPhysicalMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.28,
    roughness: 0.18,
    metalness: 0.85,
    clearcoat: 0.8,
  });
  const floatingCoins: THREE_NS.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.022, 22), coinMat);
    coin.rotation.x = Math.PI / 2;
    coin.position.set(-0.14 + i * 0.14, 0.26 + (i % 2) * 0.12, 0);
    coin.visible = false;
    accountsGroup.add(coin);
    floatingCoins.push(coin);
  }

  // PROP GROUP 3: Exam Clipboard + Papers + Floating 3D A+ Badge (Stage 2)
  const examGroup = new THREE.Group();
  examGroup.position.set(0.94, deskTopY + 0.018, 0.24);
  examGroup.rotation.y = -0.3;
  stage.add(examGroup);

  const clipBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.024, 0.58),
    new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.45 })
  );
  clipBoard.castShadow = true;
  examGroup.add(clipBoard);

  const examPaper = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.5),
    new THREE.MeshStandardMaterial({
      map: createExamSheetTexture(THREE, maxAnisotropy),
      roughness: 0.42,
    })
  );
  examPaper.rotation.x = -Math.PI / 2;
  examPaper.position.y = 0.015;
  examGroup.add(examPaper);

  const examStarBadge = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x1e88e5,
      emissiveIntensity: 0.45,
      roughness: 0.16,
      metalness: 0.5,
      clearcoat: 1,
    })
  );
  examStarBadge.position.set(0, 0.38, 0);
  examStarBadge.visible = false;
  examGroup.add(examStarBadge);

  // Small potted desk plant on far left corner
  const plantPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.09, 0.18, 18),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.42 })
  );
  plantPot.position.set(-1.28, deskTopY + 0.09, 0.48);
  plantPot.castShadow = true;
  stage.add(plantPot);

  const leafMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.45 });
  const leafGeo = new THREE.SphereGeometry(0.075, 10, 8);
  leafGeo.scale(0.42, 1.6, 0.14);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const lf = new THREE.Mesh(leafGeo, leafMat);
    lf.position.set(-1.28 + Math.cos(a) * 0.06, deskTopY + 0.24, 0.48 + Math.sin(a) * 0.06);
    lf.rotation.set(0.45, -a, 0.25);
    stage.add(lf);
  }

  // 3D Anchor Points for live projected callout badge (Stage 0 = Phone, Stage 1 = Ledger, Stage 2 = Exam)
  const stageAnchors: [THREE_NS.Object3D, THREE_NS.Object3D, THREE_NS.Object3D] = [
    new THREE.Object3D(),
    new THREE.Object3D(),
    new THREE.Object3D(),
  ];
  stageAnchors[0].position.set(0.42, 1.98, -0.1); // Near raised phone & ear
  stageAnchors[1].position.set(0.06, 1.66, 0.48); // Above accounts ledger
  stageAnchors[2].position.set(0.94, 1.72, 0.24); // Above exam clipboard
  stage.add(stageAnchors[0], stageAnchors[1], stageAnchors[2]);

  // Resize handling
  let viewW = initW;
  let viewH = initH;
  const handleResize = () => {
    viewW = Math.max(container.clientWidth, 1);
    viewH = Math.max(container.clientHeight, 1);
    camera.aspect = viewW / viewH;
    camera.updateProjectionMatrix();
    renderer.setSize(viewW, viewH, false);
    const maxDpr = viewW < 640 ? 1.75 : 2;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr)
    );
    // Keep full desk + character cleanly framed on both mobile & desktop aspect ratios
    const aspect = viewW / viewH;
    const dist = aspect < 1.15 ? 7.3 : 6.15;
    baseCameraPos.set(0.32, 2.48, dist);
  };
  handleResize();

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  window.addEventListener('resize', handleResize);
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
  resizeObserver?.observe(container);

  // Subtle 7° parallax
  const MAX_PARALLAX = (7 * Math.PI) / 180;
  let targetNormX = 0;
  let targetNormY = 0;
  let curAngleY = 0;
  let curAngleX = 0;

  const updatePointer = (cx: number, cy: number) => {
    const r = container.getBoundingClientRect();
    if (!r.width || !r.height) return;
    targetNormX = THREE.MathUtils.clamp(((cx - r.left) / r.width) * 2 - 1, -1, 1);
    targetNormY = THREE.MathUtils.clamp(((cy - r.top) / r.height) * 2 - 1, -1, 1);
  };
  const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
  const onPointerLeave = () => {
    targetNormX = 0;
    targetNormY = 0;
  };
  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });

  // Reusable zero-GC scratch vectors
  const _offsetVec = new THREE.Vector3();
  const _projPos = new THREE.Vector3();

  let isVisible = false;
  let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
  let animFrameId = 0;
  let lastNow = performance.now();
  let elapsed = 0;
  let lastStage: DeskTaskStage = 0;

  // Smoothly damped arm/head pose values
  const pose = {
    torsoYaw: 0,
    headYaw: 0,
    headPitch: 0,
    rShX: -0.4,
    rShZ: 0.25,
    rElX: -1.4,
    lShX: -0.5,
    lElX: -1.1,
  };

  const STAGE_DURATION = 4.2; // 4.2s per task -> 12.6s full institutional workflow loop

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
      const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (st === gl.UNSIGNALED) {
        animFrameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        animFrameId = window.setTimeout(cb, 80);
      }
    };
    animFrameId = window.setTimeout(poll, 5);
  };

  const renderFrame = (now: number) => {
    if (disposed || !isVisible || !isTabVisible) {
      animFrameId = 0;
      return;
    }

    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;
    if (!reducedMotion) {
      elapsed += dt;
    }

    const forced = getForcedStage();
    const activeStage: DeskTaskStage =
      forced !== null
        ? forced
        : ((Math.floor(elapsed / STAGE_DURATION) % 3) as DeskTaskStage);

    if (activeStage !== lastStage) {
      lastStage = activeStage;
      const nextTex =
        activeStage === 0
          ? screenTextures.call
          : activeStage === 1
            ? screenTextures.accounts
            : screenTextures.exam;
      monitorScreenMat.map = nextTex;
      monitorScreenMat.emissiveMap = nextTex;
      monitorScreenMat.needsUpdate = true;
      onActiveStageChange?.(activeStage);
    }

    // Target poses for each institutional task:
    // Stage 0: Calling students/guardians (right hand raises phone to ear, warm talking nods)
    // Stage 1: Keeping accounts (typing & calculating on ledger, coins rise)
    // Stage 2: Adding exams & results (pivots right, pen writes smoothly on exam sheet)
    let gTorsoYaw = 0;
    let gHeadYaw = 0;
    let gHeadPitch = 0;
    let gRShX = -0.55;
    let gRShZ = 0.2;
    let gRElX = -1.2;
    let gLShX = -0.58;
    let gLElX = -1.12;

    if (activeStage === 0) {
      gTorsoYaw = 0.08;
      gHeadYaw = 0.14 + Math.sin(elapsed * 2.8) * 0.05;
      gHeadPitch = -0.04 + Math.sin(elapsed * 4.5) * 0.06;
      gRShX = -0.92;
      gRShZ = 0.44;
      gRElX = -1.88; // Hand raises smartphone smoothly right beside right ear!
      gLShX = -0.58;
      gLElX = -1.1 + Math.sin(elapsed * 3.0) * 0.06;
    } else if (activeStage === 1) {
      gTorsoYaw = -0.06;
      gHeadYaw = -0.18;
      gHeadPitch = 0.16;
      gRShX = -0.66 + Math.sin(elapsed * 8.5) * 0.05;
      gRShZ = 0.06;
      gRElX = -1.16 + Math.cos(elapsed * 8.5) * 0.06;
      gLShX = -0.68 + Math.cos(elapsed * 7.8) * 0.05;
      gLElX = -1.18 + Math.sin(elapsed * 7.8) * 0.06;
    } else {
      gTorsoYaw = 0.24;
      gHeadYaw = 0.22;
      gHeadPitch = 0.22;
      gRShX = -0.78 + Math.sin(elapsed * 6.5) * 0.04;
      gRShZ = 0.28 + Math.cos(elapsed * 6.5) * 0.06;
      gRElX = -1.04 + Math.sin(elapsed * 9.0) * 0.05;
      gLShX = -0.55;
      gLElX = -1.08;
    }

    const dampK = reducedMotion ? 20 : 6.5;
    pose.torsoYaw = THREE.MathUtils.damp(pose.torsoYaw, gTorsoYaw, dampK, dt);
    pose.headYaw = THREE.MathUtils.damp(pose.headYaw, gHeadYaw, dampK, dt);
    pose.headPitch = THREE.MathUtils.damp(pose.headPitch, gHeadPitch, dampK, dt);
    pose.rShX = THREE.MathUtils.damp(pose.rShX, gRShX, dampK, dt);
    pose.rShZ = THREE.MathUtils.damp(pose.rShZ, gRShZ, dampK, dt);
    pose.rElX = THREE.MathUtils.damp(pose.rElX, gRElX, dampK, dt);
    pose.lShX = THREE.MathUtils.damp(pose.lShX, gLShX, dampK, dt);
    pose.lElX = THREE.MathUtils.damp(pose.lElX, gLElX, dampK, dt);

    torso.position.y = 0.06 + Math.sin(elapsed * 2.2) * 0.01;
    torso.rotation.y = pose.torsoYaw;
    head.rotation.set(pose.headPitch, pose.headYaw, 0);
    rightShoulder.rotation.set(pose.rShX, 0, pose.rShZ);
    rightElbow.rotation.set(pose.rElX, 0, 0.14);
    leftShoulder.rotation.set(pose.lShX, 0, -0.18);
    leftElbow.rotation.set(pose.lElX, 0, -0.12);

    // Stage-driven prop visuals
    const isCalling = activeStage === 0;
    const isAccounts = activeStage === 1;
    const isExams = activeStage === 2;

    heldPhone.visible = isCalling;
    dockedPhone.visible = !isCalling;
    if (isCalling) {
      callWaveRings.forEach((ring, i) => {
        const pulse = ((elapsed * 1.6 + i * 0.33) % 1);
        ring.scale.setScalar(0.65 + pulse * 0.9);
        (ring.material as THREE_NS.MeshBasicMaterial).opacity = (1 - pulse) * 0.78;
      });
    }

    floatingCoins.forEach((coin, i) => {
      coin.visible = isAccounts;
      if (isAccounts) {
        coin.position.y = 0.24 + Math.sin(elapsed * 3.0 + i * 1.4) * 0.09 + (i % 2) * 0.1;
        coin.rotation.z = elapsed * 2.2 + i;
      }
    });

    heldPen.visible = isExams;
    examStarBadge.visible = isExams;
    if (isExams) {
      examStarBadge.position.y = 0.36 + Math.sin(elapsed * 3.2) * 0.08;
      examStarBadge.rotation.y = elapsed * 1.8;
    }

    // Subtle parallax orbit
    const goalY = reducedMotion ? 0 : targetNormX * MAX_PARALLAX;
    const goalX = reducedMotion ? 0 : -targetNormY * (MAX_PARALLAX * 0.55);
    curAngleY = THREE.MathUtils.damp(curAngleY, goalY, 5.5, dt);
    curAngleX = THREE.MathUtils.damp(curAngleX, goalX, 5.5, dt);

    _offsetVec.copy(baseCameraPos).sub(baseTarget);
    const radius = _offsetVec.length();
    camera.position.set(
      baseTarget.x + Math.sin(curAngleY) * radius,
      baseTarget.y + _offsetVec.y + Math.sin(curAngleX) * (radius * 0.36),
      baseTarget.z + Math.cos(curAngleY) * radius
    );
    camera.lookAt(baseTarget);

    scene.updateMatrixWorld(true);
    renderer.render(scene, camera);

    // Project active task's 3D anchor onto the floating callout pill
    const calloutEl = getCalloutElement?.();
    if (calloutEl) {
      stageAnchors[activeStage].getWorldPosition(_projPos);
      _projPos.project(camera);
      const px = THREE.MathUtils.clamp((_projPos.x * 0.5 + 0.5) * viewW, 92, viewW - 92);
      const py = THREE.MathUtils.clamp((-_projPos.y * 0.5 + 0.5) * viewH, 58, viewH - 72);
      calloutEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -100%)`;
      calloutEl.style.opacity = '1';
    }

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
    if (disposed || animFrameId !== 0 || !isVisible || !isTabVisible) return;
    lastNow = performance.now();
    if (isSoftwareGl || reducedMotion) {
      renderFrame(lastNow);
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

  const observer =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible) startLoop();
            else stopLoop();
          },
          { threshold: 0.01 }
        )
      : null;
  observer?.observe(container);

  const onVisChange = () => {
    isTabVisible = !document.hidden;
    if (isTabVisible && isVisible) startLoop();
    else stopLoop();
  };
  document.addEventListener('visibilitychange', onVisChange);

  // Render an immediate first frame so the 3D scene is already painted before scrolling in
  camera.position.copy(baseCameraPos);
  camera.lookAt(baseTarget);
  scene.updateMatrixWorld(true);
  renderer.render(scene, camera);

  // Start loop immediately if currently in viewport (or if IntersectionObserver is unavailable)
  const rect = container.getBoundingClientRect();
  if (!observer || (rect.top < window.innerHeight && rect.bottom > 0)) {
    isVisible = true;
    startLoop();
  }

  return () => {
    disposed = true;
    stopLoop();
    observer?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', onVisChange);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerleave', onPointerLeave);

    screenTextures.call.dispose();
    screenTextures.accounts.dispose();
    screenTextures.exam.dispose();
    disposeObjectTree(scene);
    envTarget.dispose();
    scene.environment = null;
    renderer.dispose();
  };
}
