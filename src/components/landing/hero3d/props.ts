import type * as THREE_NS from 'three';
import {
  createContactShadowTexture,
  createFabricBumpTexture,
  createLaptopScreenTexture,
  createPhoneScreenTexture,
  createStudentIdTexture,
} from './textures';

type ThreeModule = typeof THREE_NS;

export type FloatingPropId = 'idCard' | 'megaphone' | 'chart' | 'phone';

export interface FloatingPropEntry {
  id?: FloatingPropId;
  labelOffsetY?: number;
  group: THREE_NS.Group;
  basePos: THREE_NS.Vector3;
  baseRot: THREE_NS.Euler;
  phase: number;
  speed: number;
  ampY: number;
  rotAmp: number;
}

export interface ProceduralCharacterRig {
  root: THREE_NS.Group;
  updateAnimation: (elapsedSec: number) => void;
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

/**
 * Creates a smooth tapered limb segment extending strictly from y = 0 down to y = -length
 * with hemispherical joint end caps so rotating around y = 0 or y = -length NEVER splits or clips.
 */
function createTaperedLimbGeometry(
  THREE: ThreeModule,
  rTop: number,
  rBottom: number,
  length: number,
  radialSegments = 20
): THREE_NS.LatheGeometry {
  const pts: THREE_NS.Vector2[] = [];
  const capSteps = 6;

  // Bottom hemisphere centered at y = -length
  for (let i = 0; i <= capSteps; i++) {
    const theta = (i / capSteps) * (Math.PI / 2); // 0 (bottom pole) -> pi/2 (equator)
    pts.push(
      new THREE.Vector2(
        Math.sin(theta) * rBottom,
        -length - Math.cos(theta) * rBottom
      )
    );
  }

  // Smooth organic muscle/fabric bulge mid-shaft
  const midSteps = 5;
  for (let i = 1; i < midSteps; i++) {
    const t = i / midSteps;
    const y = -length * (1 - t);
    const baseR = rBottom + (rTop - rBottom) * t;
    const bulge = Math.sin(t * Math.PI) * 0.008;
    pts.push(new THREE.Vector2(baseR + bulge, y));
  }

  // Top hemisphere centered at y = 0
  for (let i = 0; i <= capSteps; i++) {
    const theta = (i / capSteps) * (Math.PI / 2); // 0 (equator) -> pi/2 (top pole)
    pts.push(
      new THREE.Vector2(
        Math.cos(theta) * rTop,
        Math.sin(theta) * rTop
      )
    );
  }

  return new THREE.LatheGeometry(pts, radialSegments);
}

/**
 * Builds a detailed Pixar-style hand (palm, thumb, and 4 softly curved fingers)
 * pivoted cleanly at the wrist (0, 0, 0) extending along -Y.
 */
function createSculptedHand(
  THREE: ThreeModule,
  skinMat: THREE_NS.Material,
  side: 'left' | 'right',
  openPalm: boolean
): THREE_NS.Group {
  const sign = side === 'right' ? 1 : -1;
  const hand = new THREE.Group();

  // Wrist connector ball
  const wristJoint = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 14), skinMat);
  wristJoint.castShadow = true;
  hand.add(wristJoint);

  // Sculpted rounded palm
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.072, 20, 16), skinMat);
  palm.scale.set(1.06, 1.12, 0.56);
  palm.position.set(0, -0.078, 0.006);
  palm.castShadow = true;
  hand.add(palm);

  // 4 fingers (index, middle, ring, pinky)
  const fingerSpecs = [
    { x: -0.044 * sign, len: 0.068, r: 0.017, curl: openPalm ? 0.18 : 0.62 },
    { x: -0.015 * sign, len: 0.076, r: 0.018, curl: openPalm ? 0.16 : 0.66 },
    { x: 0.015 * sign, len: 0.072, r: 0.017, curl: openPalm ? 0.2 : 0.7 },
    { x: 0.042 * sign, len: 0.058, r: 0.015, curl: openPalm ? 0.26 : 0.76 },
  ];

  for (const spec of fingerSpecs) {
    const knuckle = new THREE.Group();
    knuckle.position.set(spec.x, -0.142, 0.004);
    knuckle.rotation.x = spec.curl;

    const fingerGeo = createTaperedLimbGeometry(THREE, spec.r, spec.r * 0.82, spec.len, 12);
    const fingerMesh = new THREE.Mesh(fingerGeo, skinMat);
    fingerMesh.castShadow = true;
    knuckle.add(fingerMesh);

    hand.add(knuckle);
  }

  // Articulated thumb on inner side of palm
  const thumbBase = new THREE.Group();
  thumbBase.position.set(-0.062 * sign, -0.066, 0.02);
  thumbBase.rotation.set(openPalm ? 0.25 : 0.45, 0, -0.52 * sign);

  const thumbGeo = createTaperedLimbGeometry(THREE, 0.02, 0.016, 0.058, 12);
  const thumbMesh = new THREE.Mesh(thumbGeo, skinMat);
  thumbMesh.castShadow = true;
  thumbBase.add(thumbMesh);
  hand.add(thumbBase);

  return hand;
}

/**
 * Builds a detailed multi-part Pixar sneaker pivoted cleanly at the ankle (0, 0, 0).
 */
function createSculptedSneaker(
  THREE: ThreeModule,
  upperMat: THREE_NS.Material,
  soleMat: THREE_NS.Material,
  accentMat: THREE_NS.Material,
  sockMat: THREE_NS.Material
): THREE_NS.Group {
  const shoe = new THREE.Group();

  // Ribbed white crew sock emerging from cuff into shoe collar
  const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.064, 0.11, 18), sockMat);
  sock.position.set(0, -0.02, 0);
  sock.castShadow = true;
  shoe.add(sock);

  // Rounded midsole platform
  const soleShape = createRoundedBoxShape(0.175, 0.34, 0.082, THREE);
  const soleGeo = new THREE.ExtrudeGeometry(soleShape, {
    depth: 0.052,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 3,
  });
  soleGeo.rotateX(Math.PI / 2);
  soleGeo.center();
  const sole = new THREE.Mesh(soleGeo, soleMat);
  sole.position.set(0, -0.145, 0.068);
  sole.castShadow = true;
  sole.receiveShadow = true;
  shoe.add(sole);

  // Blue rubber outsole tread strip
  const tread = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.016, 0.31), accentMat);
  tread.position.set(0, -0.178, 0.068);
  shoe.add(tread);

  // Sculpted sneaker upper body
  const upper = new THREE.Mesh(new THREE.SphereGeometry(0.095, 22, 16), upperMat);
  upper.scale.set(0.92, 0.85, 1.48);
  upper.position.set(0, -0.09, 0.062);
  upper.castShadow = true;
  shoe.add(upper);

  // Rounded white toe cap bumper
  const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 14), soleMat);
  toeCap.scale.set(0.94, 0.62, 0.86);
  toeCap.position.set(0, -0.11, 0.185);
  toeCap.castShadow = true;
  shoe.add(toeCap);

  // Tongue + 3 crisp lace bars
  const tongue = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.06, 6, 12), accentMat);
  tongue.position.set(0, -0.048, 0.082);
  tongue.rotation.x = 0.55;
  shoe.add(tongue);

  const laceGeo = new THREE.CapsuleGeometry(0.008, 0.065, 4, 8);
  laceGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    const lace = new THREE.Mesh(laceGeo, soleMat);
    lace.position.set(0, -0.048 - i * 0.018, 0.098 + i * 0.028);
    shoe.add(lace);
  }

  return shoe;
}

export function createStudioBackdropSet(THREE: ThreeModule): {
  pedestalGroup: THREE_NS.Group;
  backdropGroup: THREE_NS.Group;
  pedestalTopY: number;
} {
  const pedestalGroup = new THREE.Group();
  pedestalGroup.name = 'StudioPedestal';

  // Soft radial contact shadow under the pedestal
  const shadowTex = createContactShadowTexture(THREE);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.62,
  });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.008;
  pedestalGroup.add(shadowPlane);

  // Sleek compact warm-cream studio stool (radius 0.68 so seated legs hang cleanly outside!)
  const profilePoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.66, 0),
    new THREE.Vector2(0.69, 0.04),
    new THREE.Vector2(0.69, 0.88),
    new THREE.Vector2(0.64, 0.94),
    new THREE.Vector2(0, 0.94),
  ];
  const pedestalGeo = new THREE.LatheGeometry(profilePoints, 56);
  const pedestalMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf3fc,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.18,
    clearcoatRoughness: 0.4,
  });
  const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestalMesh.castShadow = true;
  pedestalMesh.receiveShadow = true;
  pedestalGroup.add(pedestalMesh);

  // Subtle glowing sky-blue bevel trim ring near top of stool
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x1e88e5,
    emissive: 0x0a3d91,
    emissiveIntensity: 0.32,
    roughness: 0.22,
    metalness: 0.62,
  });
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.685, 0.022, 16, 64), ringMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = 0.89;
  pedestalGroup.add(collarRing);

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.695, 0.018, 14, 64), ringMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.03;
  pedestalGroup.add(baseRing);

  // Backdrop architectural arch & studio accents matching Pixar video aesthetic
  const backdropGroup = new THREE.Group();
  backdropGroup.name = 'StudioBackdrop';

  const archOuter = new THREE.Shape();
  archOuter.absarc(0, 2.38, 1.38, 0, Math.PI, false);
  archOuter.lineTo(-1.38, 0);
  archOuter.lineTo(1.38, 0);
  archOuter.closePath();

  const archInner = new THREE.Path();
  archInner.absarc(0, 2.38, 1.08, 0, Math.PI, false);
  archInner.lineTo(-1.08, 0.12);
  archInner.lineTo(1.08, 0.12);
  archInner.closePath();
  archOuter.holes.push(archInner);

  const archGeo = new THREE.ExtrudeGeometry(archOuter, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 5,
    curveSegments: 40,
  });
  archGeo.translate(0, 0, -0.14);

  const archMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    roughness: 0.22,
    metalness: 0.24,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const archMesh = new THREE.Mesh(archGeo, archMat);
  archMesh.position.set(0, 0, -1.25);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  backdropGroup.add(archMesh);

  // Soft translucent luminous glass panel inside the arch
  const innerArchShape = new THREE.Shape();
  innerArchShape.absarc(0, 2.38, 1.07, 0, Math.PI, false);
  innerArchShape.lineTo(-1.07, 0.12);
  innerArchShape.lineTo(1.07, 0.12);
  innerArchShape.closePath();
  const innerArchGeo = new THREE.ShapeGeometry(innerArchShape, 36);
  const innerArchMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    emissive: 0x1e88e5,
    emissiveIntensity: 0.12,
    roughness: 0.24,
    metalness: 0.05,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
  });
  const innerArch = new THREE.Mesh(innerArchGeo, innerArchMat);
  innerArch.position.set(0, 0, -1.32);
  backdropGroup.add(innerArch);

  // Fluted architectural column behind left flank (matches studio reference!)
  const fluteMat = new THREE.MeshStandardMaterial({
    color: 0xb9dcfa,
    roughness: 0.36,
    metalness: 0.08,
  });
  const fluteGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.35, 14);
  for (let i = 0; i < 9; i++) {
    const rod = new THREE.Mesh(fluteGeo, fluteMat);
    rod.position.set(-1.72 + i * 0.115, 1.18, -1.48);
    rod.castShadow = true;
    rod.receiveShadow = true;
    backdropGroup.add(rod);
  }

  // Studio side dome accents
  const domeGeo = new THREE.SphereGeometry(0.6, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.28,
    metalness: 0.1,
    clearcoat: 0.45,
  });
  const leftDome = new THREE.Mesh(domeGeo, domeMat);
  leftDome.position.set(-2.05, 0, -0.68);
  leftDome.receiveShadow = true;
  backdropGroup.add(leftDome);

  const rightDome = new THREE.Mesh(domeGeo, domeMat);
  rightDome.scale.setScalar(0.84);
  rightDome.position.set(2.02, 0, -0.62);
  rightDome.receiveShadow = true;
  backdropGroup.add(rightDome);

  // Warm studio stepped blocks + potted 3D desk plant beside pedestal
  const blockMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.48,
    metalness: 0.04,
  });
  const sideBlockShape = createRoundedBoxShape(0.76, 0.76, 0.08, THREE);
  const sideBlockGeo = new THREE.ExtrudeGeometry(sideBlockShape, {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  sideBlockGeo.rotateX(Math.PI / 2);
  sideBlockGeo.center();
  const sideBlock = new THREE.Mesh(sideBlockGeo, blockMat);
  sideBlock.position.set(1.24, 0.28, -0.22);
  sideBlock.rotation.y = -0.22;
  sideBlock.castShadow = true;
  sideBlock.receiveShadow = true;
  backdropGroup.add(sideBlock);

  // Small potted 3D studio plant sitting cleanly on top of sideBlock
  const plantGroup = new THREE.Group();
  plantGroup.position.set(1.16, 0.56, -0.22);
  const potMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    roughness: 0.38,
    metalness: 0.08,
  });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.26, 22), potMat);
  pot.position.y = 0.13;
  pot.castShadow = true;
  plantGroup.add(pot);

  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.42,
    metalness: 0.06,
    side: THREE.DoubleSide,
  });
  const leafGeo = new THREE.SphereGeometry(0.11, 12, 10);
  leafGeo.scale(0.42, 1.75, 0.12);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(Math.cos(angle) * 0.09, 0.34 + (i % 2) * 0.06, Math.sin(angle) * 0.09);
    leaf.rotation.set(0.45, -angle, 0.25);
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }
  backdropGroup.add(plantGroup);

  const stackDiscGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.14, 28);
  for (let i = 0; i < 3; i++) {
    const disc = new THREE.Mesh(stackDiscGeo, blockMat);
    disc.position.set(-1.12 + i * 0.04, 0.07 + i * 0.15, 0.08);
    disc.castShadow = true;
    disc.receiveShadow = true;
    backdropGroup.add(disc);
  }

  return { pedestalGroup, backdropGroup, pedestalTopY: 0.94 };
}

export function createProceduralCharacter(
  THREE: ThreeModule,
  maxAnisotropy: number
): ProceduralCharacterRig {
  const root = new THREE.Group();
  root.name = 'ProceduralPixarCharacter';

  const fabricBump = createFabricBumpTexture(THREE);

  // Realistic Pixar PBR Material Palette (distinct roughness, sheen, clearcoat, metalness)
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xf2be9b,
    roughness: 0.46,
    metalness: 0.01,
    sheen: 0.32,
    sheenRoughness: 0.68,
    sheenColor: new THREE.Color(0xffd6ba),
    clearcoat: 0.06,
    clearcoatRoughness: 0.65,
  });
  const cheekMat = new THREE.MeshStandardMaterial({
    color: 0xec9282,
    roughness: 0.62,
    metalness: 0.0,
    transparent: true,
    opacity: 0.32,
  });
  const shirtMat = new THREE.MeshPhysicalMaterial({
    color: 0x103c8c,
    roughness: 0.78,
    metalness: 0.02,
    sheen: 0.55,
    sheenRoughness: 0.72,
    sheenColor: new THREE.Color(0x60a5fa),
    bumpMap: fabricBump,
    bumpScale: 0.006,
  });
  const collarMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b2a66,
    roughness: 0.82,
    metalness: 0.02,
    sheen: 0.4,
  });
  const pantsMat = new THREE.MeshPhysicalMaterial({
    color: 0x334e74,
    roughness: 0.82,
    metalness: 0.03,
    sheen: 0.45,
    sheenRoughness: 0.8,
    sheenColor: new THREE.Color(0x93c5fd),
    bumpMap: fabricBump,
    bumpScale: 0.008,
  });
  const capMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d2149,
    roughness: 0.66,
    metalness: 0.04,
    sheen: 0.5,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color(0x60a5fa),
    bumpMap: fabricBump,
    bumpScale: 0.007,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x161d2e,
    roughness: 0.54,
    metalness: 0.06,
  });
  const glassesFrameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.18,
    metalness: 0.82,
  });
  const glassesLensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.24,
  });
  const scleraMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const irisMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.12,
    clearcoat: 1.0,
  });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const lipMat = new THREE.MeshStandardMaterial({
    color: 0xc26e5c,
    roughness: 0.52,
    metalness: 0.02,
  });
  const shoeSoleMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.36,
    metalness: 0.04,
  });
  const shoeUpperMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    roughness: 0.44,
    metalness: 0.08,
    sheen: 0.4,
    bumpMap: fabricBump,
    bumpScale: 0.005,
  });
  const shoeAccentMat = new THREE.MeshStandardMaterial({
    color: 0x0b2559,
    roughness: 0.34,
    metalness: 0.16,
  });
  const sockMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.84,
    metalness: 0.0,
  });

  // Shift seated figure slightly forward on the 0.68-radius stool so knees & shins clear the edge cleanly
  const seatedOffsetZ = 0.16;

  // 1. Sculpted Pelvis sitting flush at y = 0 on pedestalTopY
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.245, 28, 22), pantsMat);
  pelvis.scale.set(1.16, 0.56, 0.94);
  pelvis.position.set(0, 0.135, seatedOffsetZ - 0.08);
  pelvis.castShadow = true;
  pelvis.receiveShadow = true;
  root.add(pelvis);

  // Subtle belt waistband
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.235, 0.024, 12, 32),
    capMat
  );
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.12, 0.86, 1);
  belt.position.set(0, 0.24, seatedOffsetZ - 0.08);
  root.add(belt);

  // 2. Hierarchical Seated Legs (strictly outside pedestal radius -> ZERO pedestal clipping!)
  const buildSeatedLeg = (
    side: 'left' | 'right',
    hipPos: [number, number, number],
    thighRot: [number, number, number],
    kneeRot: [number, number, number],
    ankleRot: [number, number, number]
  ) => {
    const thighLen = 0.48;
    const shinLen = 0.45;

    const hipJoint = new THREE.Group();
    hipJoint.position.set(hipPos[0], hipPos[1], hipPos[2]);
    hipJoint.rotation.set(thighRot[0], thighRot[1], thighRot[2]);
    root.add(hipJoint);

    const thighGeo = createTaperedLimbGeometry(THREE, 0.112, 0.092, thighLen, 22);
    const thighMesh = new THREE.Mesh(thighGeo, pantsMat);
    thighMesh.castShadow = true;
    thighMesh.receiveShadow = true;
    hipJoint.add(thighMesh);

    // Knee pivot at exact end of thigh (0, -thighLen, 0)
    const kneeJoint = new THREE.Group();
    kneeJoint.position.set(0, -thighLen, 0);
    kneeJoint.rotation.set(kneeRot[0], kneeRot[1], kneeRot[2]);
    hipJoint.add(kneeJoint);

    const shinGeo = createTaperedLimbGeometry(THREE, 0.09, 0.072, shinLen, 20);
    const shinMesh = new THREE.Mesh(shinGeo, pantsMat);
    shinMesh.castShadow = true;
    shinMesh.receiveShadow = true;
    kneeJoint.add(shinMesh);

    // Rolled denim cuff at bottom of shin
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.022, 12, 24), collarMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0, -shinLen + 0.02, 0);
    kneeJoint.add(cuff);

    // Ankle pivot at exact end of shin (0, -shinLen, 0)
    const ankleJoint = new THREE.Group();
    ankleJoint.position.set(0, -shinLen, 0);
    ankleJoint.rotation.set(ankleRot[0], ankleRot[1], ankleRot[2]);
    kneeJoint.add(ankleJoint);

    const sneaker = createSculptedSneaker(
      THREE,
      shoeUpperMat,
      shoeSoleMat,
      shoeAccentMat,
      sockMat
    );
    sneaker.rotation.y = side === 'left' ? -0.14 : 0.16;
    ankleJoint.add(sneaker);

    return { hipJoint, kneeJoint, ankleJoint };
  };

  // Left thigh extends forward along +Z (x rotation = -PI/2 tilts -Y toward +Z), knee bends down (+PI/2)
  const leftLeg = buildSeatedLeg(
    'left',
    [-0.155, 0.145, seatedOffsetZ + 0.02],
    [-Math.PI / 2 - 0.02, 0, -0.14],
    [Math.PI / 2 - 0.16, 0, 0.08],
    [0.14, 0, 0]
  );

  // Right leg slightly relaxed & natural asymmetric stance (cleanly clearing stool & left leg)
  const rightLeg = buildSeatedLeg(
    'right',
    [0.155, 0.145, seatedOffsetZ + 0.02],
    [-Math.PI / 2 + 0.04, 0, 0.16],
    [Math.PI / 2 - 0.06, 0, -0.08],
    [0.08, 0, 0]
  );

  // 3. Sculpted Torso Group (tapered Lathe chest + collar + backpack + curved shoulder straps)
  const torso = new THREE.Group();
  torso.position.set(0, 0.24, seatedOffsetZ - 0.08);
  root.add(torso);

  const torsoProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0.01),
    new THREE.Vector2(0.255, 0.1),
    new THREE.Vector2(0.268, 0.3),
    new THREE.Vector2(0.295, 0.5),
    new THREE.Vector2(0.265, 0.62),
    new THREE.Vector2(0.145, 0.67),
    new THREE.Vector2(0.095, 0.68),
    new THREE.Vector2(0, 0.68),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 36);
  const chestMesh = new THREE.Mesh(torsoGeo, shirtMat);
  chestMesh.scale.set(1.08, 1.0, 0.8);
  chestMesh.castShadow = true;
  chestMesh.receiveShadow = true;
  torso.add(chestMesh);

  // T-shirt bottom hem + crew-neck collar ring
  const hemRing = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.022, 12, 32), shirtMat);
  hemRing.rotation.x = Math.PI / 2;
  hemRing.scale.set(1.08, 0.8, 1);
  hemRing.position.y = 0.02;
  torso.add(hemRing);

  const neckCollar = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.026, 14, 28), collarMat);
  neckCollar.rotation.x = Math.PI / 2 + 0.08;
  neckCollar.position.set(0, 0.665, 0.015);
  torso.add(neckCollar);

  // Sculpted Backpack + Front Pocket + Curved Shoulder Straps
  const packShape = createRoundedBoxShape(0.42, 0.48, 0.11, THREE);
  const packGeo = new THREE.ExtrudeGeometry(packShape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
  });
  packGeo.center();
  const packMesh = new THREE.Mesh(packGeo, capMat);
  packMesh.position.set(0, 0.34, -0.29);
  packMesh.castShadow = true;
  torso.add(packMesh);

  const pocketShape = createRoundedBoxShape(0.32, 0.2, 0.06, THREE);
  const pocketGeo = new THREE.ExtrudeGeometry(pocketShape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  pocketGeo.center();
  const pocketMesh = new THREE.Mesh(pocketGeo, shoeAccentMat);
  pocketMesh.position.set(0, 0.24, -0.39);
  torso.add(pocketMesh);

  // Curved shoulder straps hugging the chest cleanly
  for (const s of [-1, 1]) {
    const strapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.14, 0.56, -0.22),
      new THREE.Vector3(s * 0.2, 0.62, 0.02),
      new THREE.Vector3(s * 0.23, 0.44, 0.19),
      new THREE.Vector3(s * 0.24, 0.22, 0.14),
      new THREE.Vector3(s * 0.2, 0.16, -0.18),
    ]);
    const strapMesh = new THREE.Mesh(
      new THREE.TubeGeometry(strapCurve, 22, 0.026, 10, false),
      capMat
    );
    strapMesh.castShadow = true;
    torso.add(strapMesh);
  }

  // Smooth Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.108, 0.18, 22), skinMat);
  neck.position.set(0, 0.72, 0.015);
  neck.castShadow = true;
  torso.add(neck);

  // 4. Sculpted Expressive Pixar Head Group
  const head = new THREE.Group();
  head.position.set(0, 0.99, 0.03);
  torso.add(head);

  // Contoured Pixar cranium + warm cheeks + subtle jaw taper via LatheGeometry
  const headProfile = [
    new THREE.Vector2(0, -0.24),
    new THREE.Vector2(0.11, -0.232),
    new THREE.Vector2(0.21, -0.175),
    new THREE.Vector2(0.275, -0.07),
    new THREE.Vector2(0.295, 0.05),
    new THREE.Vector2(0.285, 0.17),
    new THREE.Vector2(0.22, 0.275),
    new THREE.Vector2(0.12, 0.325),
    new THREE.Vector2(0, 0.34),
  ];
  const craniumGeo = new THREE.LatheGeometry(headProfile, 36);
  const cranium = new THREE.Mesh(craniumGeo, skinMat);
  cranium.scale.set(0.98, 1.0, 0.96);
  cranium.castShadow = true;
  cranium.receiveShadow = true;
  head.add(cranium);

  // Sculpted ears + subtle inner recess
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 16), skinMat);
    ear.scale.set(0.62, 1.08, 0.84);
    ear.position.set(s * 0.285, 0.005, -0.015);
    ear.castShadow = true;
    head.add(ear);

    // Subtle soft cheek blush
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), cheekMat);
    cheek.scale.set(1.15, 0.72, 0.38);
    cheek.position.set(s * 0.145, -0.045, 0.246);
    head.add(cheek);
  }

  // Sculpted Pixar hair tufts peeking cleanly under cap edges
  const backHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.298, 24, 16, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.35),
    hairMat
  );
  backHair.position.set(0, 0.02, -0.025);
  head.add(backHair);

  for (const s of [-1, 1]) {
    const sideburn = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.07, 6, 10), hairMat);
    sideburn.position.set(s * 0.245, 0.065, 0.075);
    sideburn.rotation.z = s * 0.14;
    head.add(sideburn);
  }

  // Sculpted Pixar Eyes (glossy sclera + iris + pupil + dual catchlights) + Arched Brows
  for (const s of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(s * 0.098, 0.042, 0.244);
    eyeGroup.rotation.y = s * 0.14;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 16), scleraMat);
    sclera.scale.set(1.0, 1.08, 0.65);
    eyeGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.03, 18, 14), irisMat);
    iris.scale.set(1.0, 1.08, 0.55);
    iris.position.set(0, 0.002, 0.022);
    eyeGroup.add(iris);

    const catchMain = new THREE.Mesh(new THREE.SphereGeometry(0.0095, 10, 10), catchlightMat);
    catchMain.position.set(0.011, 0.014, 0.038);
    eyeGroup.add(catchMain);

    const catchTiny = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 8), catchlightMat);
    catchTiny.position.set(-0.009, -0.008, 0.037);
    eyeGroup.add(catchTiny);

    head.add(eyeGroup);

    // Expressive sculpted eyebrow
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.046, 0.118, 0.264),
      new THREE.Vector3(s * 0.102, 0.132, 0.258),
      new THREE.Vector3(s * 0.156, 0.114, 0.228),
    ]);
    const brow = new THREE.Mesh(
      new THREE.TubeGeometry(browCurve, 12, 0.013, 8, false),
      hairMat
    );
    head.add(brow);
  }

  // Soft sculpted Pixar nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.046, 18, 16), skinMat);
  nose.scale.set(0.95, 1.08, 1.15);
  nose.position.set(0, -0.015, 0.292);
  nose.castShadow = true;
  head.add(nose);

  // Warm confident sculpted smile
  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.072, -0.105, 0.252),
    new THREE.Vector3(-0.032, -0.128, 0.272),
    new THREE.Vector3(0, -0.133, 0.276),
    new THREE.Vector3(0.032, -0.128, 0.272),
    new THREE.Vector3(0.072, -0.105, 0.252),
  ]);
  const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 16, 0.011, 8, false),
    lipMat
  );
  head.add(smile);

  // Signature Round Dark-Rimmed Glasses with glossy lenses + temple arms over ears
  const glassesGroup = new THREE.Group();
  glassesGroup.position.set(0, 0.038, 0.278);
  head.add(glassesGroup);

  const lensFrameGeo = new THREE.TorusGeometry(0.084, 0.012, 14, 32);
  const lensDiscGeo = new THREE.CircleGeometry(0.078, 28);

  for (const s of [-1, 1]) {
    const rim = new THREE.Mesh(lensFrameGeo, glassesFrameMat);
    rim.position.set(s * 0.104, 0, -0.008);
    rim.rotation.y = s * 0.14;
    glassesGroup.add(rim);

    const lens = new THREE.Mesh(lensDiscGeo, glassesLensMat);
    lens.position.set(s * 0.104, 0, -0.008);
    lens.rotation.y = s * 0.14;
    glassesGroup.add(lens);

    // Temple arm curving smoothly back over the ear
    const templeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.186, 0.012, -0.022),
      new THREE.Vector3(s * 0.268, 0.016, -0.14),
      new THREE.Vector3(s * 0.278, 0.006, -0.28),
      new THREE.Vector3(s * 0.265, -0.04, -0.32),
    ]);
    const temple = new THREE.Mesh(
      new THREE.TubeGeometry(templeCurve, 14, 0.0085, 8, false),
      glassesFrameMat
    );
    glassesGroup.add(temple);
  }

  const bridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.024, 0.012, 0.002),
    new THREE.Vector3(0, 0.024, 0.012),
    new THREE.Vector3(0.024, 0.012, 0.002),
  ]);
  const bridge = new THREE.Mesh(
    new THREE.TubeGeometry(bridgeCurve, 10, 0.009, 8, false),
    glassesFrameMat
  );
  glassesGroup.add(bridge);

  // Detailed Sculpted Baseball Cap (dome crown + top button + curved visor brim)
  const capGroup = new THREE.Group();
  capGroup.position.set(0, 0.082, -0.012);
  capGroup.rotation.x = -0.14;
  head.add(capGroup);

  const capCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.304, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.54),
    capMat
  );
  capCrown.scale.set(1.0, 0.96, 1.02);
  capCrown.castShadow = true;
  capGroup.add(capCrown);

  const capButton = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), shoeAccentMat);
  capButton.scale.set(1, 0.6, 1);
  capButton.position.set(0, 0.292, 0);
  capGroup.add(capButton);

  // Curved visor brim built via rounded ExtrudeGeometry
  const visorShape = new THREE.Shape();
  visorShape.moveTo(-0.23, 0);
  visorShape.quadraticCurveTo(-0.24, 0.19, 0, 0.24);
  visorShape.quadraticCurveTo(0.24, 0.19, 0.23, 0);
  visorShape.quadraticCurveTo(0, 0.04, -0.23, 0);
  const visorGeo = new THREE.ExtrudeGeometry(visorShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 24,
  });
  visorGeo.rotateX(Math.PI / 2);
  const visorMesh = new THREE.Mesh(visorGeo, capMat);
  visorMesh.position.set(0, 0.024, 0.22);
  visorMesh.rotation.x = 0.14;
  visorMesh.castShadow = true;
  capGroup.add(visorMesh);

  // 5. SEAMLESS HIERARCHICAL ARMS (shoulder -> upperArm -> elbow -> forearm -> wrist -> sculptedHand)
  // Because each child attaches at exact bone endpoint (0, -len, 0) with hemispherical caps,
  // NO rotation can ever detach, split, or clip the arm!

  const buildSleeveGeometry = () => {
    const pts = [
      new THREE.Vector2(0.088, -0.20),
      new THREE.Vector2(0.095, -0.18),
      new THREE.Vector2(0.094, -0.04),
      new THREE.Vector2(0.088, 0.03),
      new THREE.Vector2(0.06, 0.075),
      new THREE.Vector2(0, 0.088),
    ];
    return new THREE.LatheGeometry(pts, 24);
  };
  const sleeveGeo = buildSleeveGeometry();

  // --- LEFT ARM (resting naturally on left thigh, zero clipping) ---
  const leftShoulder = new THREE.Group();
  leftShoulder.position.set(-0.305, 0.54, 0.01);
  torso.add(leftShoulder);

  const leftSleeve = new THREE.Mesh(sleeveGeo, shirtMat);
  leftSleeve.castShadow = true;
  leftShoulder.add(leftSleeve);

  const leftUpperLen = 0.30;
  const leftUpperArm = new THREE.Mesh(
    createTaperedLimbGeometry(THREE, 0.072, 0.062, leftUpperLen, 20),
    skinMat
  );
  leftUpperArm.castShadow = true;
  leftShoulder.add(leftUpperArm);

  const leftElbow = new THREE.Group();
  leftElbow.position.set(0, -leftUpperLen, 0);
  leftShoulder.add(leftElbow);

  const leftForearmLen = 0.28;
  const leftForearmMesh = new THREE.Mesh(
    createTaperedLimbGeometry(THREE, 0.062, 0.05, leftForearmLen, 20),
    skinMat
  );
  leftForearmMesh.castShadow = true;
  leftElbow.add(leftForearmMesh);

  const leftWrist = new THREE.Group();
  leftWrist.position.set(0, -leftForearmLen, 0);
  leftElbow.add(leftWrist);

  const leftHand = createSculptedHand(THREE, skinMat, 'left', false);
  leftWrist.add(leftHand);

  // Relaxed left arm resting smoothly onto left thigh
  leftShoulder.rotation.set(-0.22, 0.06, -0.26);
  leftElbow.rotation.set(-1.12, 0, 0.24);
  leftWrist.rotation.set(-0.18, 0.2, 0.15);

  // --- RIGHT ARM (articulated toss & catch arm with exact palm anchor for laptop!) ---
  const rightShoulder = new THREE.Group();
  rightShoulder.position.set(0.305, 0.54, 0.01);
  torso.add(rightShoulder);

  const rightSleeve = new THREE.Mesh(sleeveGeo, shirtMat);
  rightSleeve.castShadow = true;
  rightShoulder.add(rightSleeve);

  const rightUpperLen = 0.31;
  const rightUpperArm = new THREE.Mesh(
    createTaperedLimbGeometry(THREE, 0.072, 0.062, rightUpperLen, 20),
    skinMat
  );
  rightUpperArm.castShadow = true;
  rightShoulder.add(rightUpperArm);

  const rightElbow = new THREE.Group();
  rightElbow.position.set(0, -rightUpperLen, 0);
  rightShoulder.add(rightElbow);

  const rightForearmLen = 0.29;
  const rightForearmMesh = new THREE.Mesh(
    createTaperedLimbGeometry(THREE, 0.062, 0.05, rightForearmLen, 20),
    skinMat
  );
  rightForearmMesh.castShadow = true;
  rightElbow.add(rightForearmMesh);

  const rightWrist = new THREE.Group();
  rightWrist.position.set(0, -rightForearmLen, 0);
  rightElbow.add(rightWrist);

  // Orient open right hand so palm faces cleanly upward (+Y) ready to hold & toss the laptop
  const rightHand = createSculptedHand(THREE, skinMat, 'right', true);
  rightHand.rotation.set(-Math.PI / 2, 0, Math.PI);
  rightWrist.add(rightHand);

  // Exact anchor right on top of the right open palm so laptop sits flush with ZERO gap/clipping
  const palmAnchor = new THREE.Object3D();
  palmAnchor.position.set(0, -0.055, 0.06);
  rightWrist.add(palmAnchor);

  // Base pose: shoulder extends gently out & forward, elbow bends cleanly up so hand holds laptop beside head
  const baseRightShoulderX = -0.34;
  const baseRightShoulderZ = 0.42;
  const baseRightElbowX = -1.78;
  const baseRightElbowZ = 0.18;
  const baseRightWristX = 0.54;

  rightShoulder.rotation.set(baseRightShoulderX, -0.06, baseRightShoulderZ);
  rightElbow.rotation.set(baseRightElbowX, 0, baseRightElbowZ);
  rightWrist.rotation.set(baseRightWristX, 0, -0.2);

  // 6. Composite 3D Brushed-Aluminum Open Laptop
  const laptopGroup = new THREE.Group();
  laptopGroup.name = 'TossedLaptop';

  const chassisMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    roughness: 0.22,
    metalness: 0.78,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
  });
  const keyboardMat = new THREE.MeshStandardMaterial({
    color: 0x0b1f44,
    roughness: 0.52,
    metalness: 0.25,
  });
  const screenTex = createLaptopScreenTexture(THREE, maxAnisotropy);
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0x1e88e5,
    emissiveMap: screenTex,
    emissiveIntensity: 0.48,
    roughness: 0.12,
    metalness: 0.08,
  });

  const baseShape = createRoundedBoxShape(0.64, 0.44, 0.04, THREE);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
  });
  baseGeo.rotateX(Math.PI / 2);
  baseGeo.center();
  const laptopBase = new THREE.Mesh(baseGeo, chassisMat);
  laptopBase.castShadow = true;
  laptopGroup.add(laptopBase);

  const keyboardRecess = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.008, 0.26), keyboardMat);
  keyboardRecess.position.set(0, 0.02, -0.02);
  laptopGroup.add(keyboardRecess);

  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.006, 0.095), keyboardMat);
  trackpad.position.set(0, 0.02, 0.145);
  laptopGroup.add(trackpad);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.014, -0.21);
  lidPivot.rotation.x = -0.34;
  laptopGroup.add(lidPivot);

  const lidGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 3,
  });
  lidGeo.translate(0, 0.22, -0.011);
  const lidMesh = new THREE.Mesh(lidGeo, chassisMat);
  lidMesh.castShadow = true;
  lidPivot.add(lidMesh);

  const displayPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), screenMat);
  displayPlane.position.set(0, 0.22, 0.016);
  lidPivot.add(displayPlane);

  root.add(laptopGroup);

  // Reusable scratch vectors (zero per-frame GC allocation)
  const _palmWorld = new THREE.Vector3();
  const _palmLocal = new THREE.Vector3();
  const LOOP_DURATION = 6.0;
  const LAPTOP_APEX_Y = 1.08;

  const updateAnimation = (elapsedSec: number) => {
    const phase = (elapsedSec % LOOP_DURATION) / LOOP_DURATION;

    // Gentle living breathing & subtle seated foot tap
    const breath = Math.sin(elapsedSec * 2.1);
    torso.position.y = 0.24 + breath * 0.012;
    leftShoulder.rotation.x = -0.22 + Math.sin(elapsedSec * 1.4) * 0.025;
    rightLeg.ankleJoint.rotation.x = 0.08 + Math.sin(elapsedSec * 2.4) * 0.04;
    leftLeg.ankleJoint.rotation.x = 0.14 - Math.sin(elapsedSec * 1.8) * 0.025;

    // 6-second smooth Pixar toss & catch choreography
    let tossY = 0;
    let spinX = 0;
    let spinY = 0;
    let tiltZ = 0;
    let armLift = 0;
    let headPitch = 0;

    if (phase < 0.16) {
      // Anticipation dip before toss
      const u = phase / 0.16;
      const dip = Math.sin(u * Math.PI);
      armLift = -0.18 * dip;
      headPitch = 0.05 * dip;
    } else if (phase < 0.66) {
      // Smooth parabolic arc + 360° flip
      const u = (phase - 0.16) / 0.5;
      const arc = 4 * u * (1 - u);
      tossY = LAPTOP_APEX_Y * arc;
      const easedSpin = 0.5 - 0.5 * Math.cos(u * Math.PI);
      spinX = easedSpin * Math.PI * 2;
      spinY = Math.sin(u * Math.PI) * 0.42;
      tiltZ = Math.sin(u * Math.PI * 2) * 0.1;

      // Launch follow-through & catch reach
      armLift =
        u < 0.24
          ? Math.sin((u / 0.24) * Math.PI) * 0.26
          : u > 0.78
            ? Math.sin(((u - 0.78) / 0.22) * Math.PI) * 0.14
            : 0;
      headPitch = -0.32 * arc;
    } else if (phase < 0.8) {
      // Soft cushioned catch absorption
      const u = (phase - 0.66) / 0.14;
      const cushion = Math.sin(u * Math.PI);
      armLift = -0.16 * cushion;
      headPitch = 0.06 * cushion;
    } else {
      // Relaxed poised hold
      const u = (phase - 0.8) / 0.2;
      const idleWave = Math.sin(u * Math.PI * 2) * 0.035;
      armLift = idleWave;
      tiltZ = Math.sin(u * Math.PI) * 0.03;
    }

    // Articulated shoulder/elbow/wrist follow-through (keeps palm level & joints intact!)
    rightShoulder.rotation.x = baseRightShoulderX - armLift * 0.42;
    rightElbow.rotation.x = baseRightElbowX - armLift * 0.62;
    rightWrist.rotation.x = baseRightWristX + armLift * 0.48;

    torso.rotation.x = -headPitch * 0.14;
    head.rotation.x = headPitch;
    head.rotation.y = 0.12 + Math.sin(elapsedSec * 0.9) * 0.05;

    // Anchor laptop strictly to exact world position of right palm (zero clipping or floating!)
    root.updateMatrixWorld(true);
    palmAnchor.getWorldPosition(_palmWorld);
    _palmLocal.copy(_palmWorld);
    root.worldToLocal(_palmLocal);

    laptopGroup.position.set(
      _palmLocal.x + 0.02,
      _palmLocal.y + 0.045 + tossY,
      _palmLocal.z + 0.02
    );
    laptopGroup.rotation.set(-0.14 + spinX, -0.32 + spinY, tiltZ);
  };

  // Initialize exact resting pose immediately on frame 0
  updateAnimation(0);

  return {
    root,
    updateAnimation,
  };
}

export function createFloatingProps(
  THREE: ThreeModule,
  maxAnisotropy: number
): FloatingPropEntry[] {
  const entries: FloatingPropEntry[] = [];

  // 1. Student ID Card
  const idCardGroup = new THREE.Group();
  idCardGroup.name = 'FloatingStudentIdCard';

  const cardShape = createRoundedBoxShape(0.64, 0.88, 0.07, THREE);
  const cardGeo = new THREE.ExtrudeGeometry(cardShape, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 3,
  });
  cardGeo.center();
  const cardBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.7,
  });
  const cardMesh = new THREE.Mesh(cardGeo, cardBodyMat);
  cardMesh.castShadow = true;
  idCardGroup.add(cardMesh);

  const idTex = createStudentIdTexture(THREE, maxAnisotropy);
  const idFaceMat = new THREE.MeshStandardMaterial({
    map: idTex,
    roughness: 0.22,
    metalness: 0.04,
  });
  const idFace = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.8), idFaceMat);
  idFace.position.z = 0.03;
  idCardGroup.add(idFace);

  const clipMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.2,
    metalness: 0.8,
  });
  const clipRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.017, 12, 24), clipMat);
  clipRing.position.set(0, 0.49, 0);
  idCardGroup.add(clipRing);

  entries.push({
    id: 'idCard',
    labelOffsetY: 0.56,
    group: idCardGroup,
    basePos: new THREE.Vector3(-1.86, 2.52, 0.42),
    baseRot: new THREE.Euler(0.08, 0.34, -0.1),
    phase: 0.2,
    speed: 1.35,
    ampY: 0.14,
    rotAmp: 0.07,
  });

  // 2. Megaphone
  const megaphoneGroup = new THREE.Group();
  megaphoneGroup.name = 'FloatingMegaphone';

  const hornPts = [
    new THREE.Vector2(0.085, -0.24),
    new THREE.Vector2(0.105, -0.13),
    new THREE.Vector2(0.16, 0.04),
    new THREE.Vector2(0.3, 0.32),
    new THREE.Vector2(0.265, 0.32),
    new THREE.Vector2(0.125, 0.04),
    new THREE.Vector2(0.075, -0.13),
  ];
  const hornGeo = new THREE.LatheGeometry(hornPts, 28);
  hornGeo.rotateZ(-Math.PI / 2);
  const hornMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.18,
    metalness: 0.15,
    clearcoat: 0.95,
  });
  const hornMesh = new THREE.Mesh(hornGeo, hornMat);
  hornMesh.castShadow = true;
  megaphoneGroup.add(hornMesh);

  const blueAccentMat = new THREE.MeshStandardMaterial({
    color: 0x1e88e5,
    roughness: 0.3,
    metalness: 0.28,
  });
  const rearCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.15, 22), blueAccentMat);
  rearCap.rotation.z = Math.PI / 2;
  rearCap.position.set(-0.26, 0, 0);
  megaphoneGroup.add(rearCap);

  const handle = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.2, 6, 12), blueAccentMat);
  handle.position.set(-0.13, -0.2, 0);
  handle.rotation.z = -0.22;
  megaphoneGroup.add(handle);

  const waveMat = new THREE.MeshBasicMaterial({
    color: 0xe3f2fd,
    transparent: true,
    opacity: 0.65,
  });
  const waveRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.014, 10, 28), waveMat);
  waveRing.rotation.y = Math.PI / 2;
  waveRing.position.set(0.43, 0, 0);
  megaphoneGroup.add(waveRing);

  entries.push({
    id: 'megaphone',
    labelOffsetY: 0.42,
    group: megaphoneGroup,
    basePos: new THREE.Vector3(1.88, 2.66, 0.32),
    baseRot: new THREE.Euler(-0.1, -0.45, 0.18),
    phase: 1.7,
    speed: 1.5,
    ampY: 0.16,
    rotAmp: 0.08,
  });

  // 3. 3D Analytics Chart
  const chartGroup = new THREE.Group();
  chartGroup.name = 'FloatingAnalyticsChart';

  const chartBackShape = createRoundedBoxShape(0.92, 0.68, 0.08, THREE);
  const chartBackGeo = new THREE.ExtrudeGeometry(chartBackShape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
  });
  chartBackGeo.center();
  const chartBackMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 1,
    transparent: true,
    opacity: 0.86,
  });
  const chartBack = new THREE.Mesh(chartBackGeo, chartBackMat);
  chartBack.castShadow = true;
  chartGroup.add(chartBack);

  const barColors = [0x90caf9, 0x42a5f5, 0x1e88e5, 0x0a3d91];
  const barHeights = [0.16, 0.26, 0.34, 0.45];
  barHeights.forEach((h, i) => {
    const barMat = new THREE.MeshPhysicalMaterial({
      color: barColors[i],
      roughness: 0.24,
      metalness: 0.16,
      clearcoat: 0.6,
    });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.105, h, 0.07), barMat);
    bar.position.set(-0.24 + i * 0.165, -0.21 + h / 2, 0.055);
    chartGroup.add(bar);
  });

  const trendCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.26, -0.02, 0.1),
    new THREE.Vector3(-0.08, 0.08, 0.1),
    new THREE.Vector3(0.09, 0.14, 0.1),
    new THREE.Vector3(0.26, 0.26, 0.1),
  ]);
  const trendMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    roughness: 0.18,
  });
  const trendTube = new THREE.Mesh(new THREE.TubeGeometry(trendCurve, 20, 0.019, 8, false), trendMat);
  chartGroup.add(trendTube);

  entries.push({
    id: 'chart',
    labelOffsetY: 0.44,
    group: chartGroup,
    basePos: new THREE.Vector3(-1.68, 1.36, 0.85),
    baseRot: new THREE.Euler(0.06, 0.36, 0.06),
    phase: 3.1,
    speed: 1.25,
    ampY: 0.13,
    rotAmp: 0.06,
  });

  // 4. Smartphone
  const phoneGroup = new THREE.Group();
  phoneGroup.name = 'FloatingPhone';

  const phoneBodyShape = createRoundedBoxShape(0.44, 0.82, 0.065, THREE);
  const phoneBodyGeo = new THREE.ExtrudeGeometry(phoneBodyShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 3,
  });
  phoneBodyGeo.center();
  const phoneChassisMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a3d91,
    roughness: 0.2,
    metalness: 0.72,
    clearcoat: 0.8,
  });
  const phoneBody = new THREE.Mesh(phoneBodyGeo, phoneChassisMat);
  phoneBody.castShadow = true;
  phoneGroup.add(phoneBody);

  const phoneTex = createPhoneScreenTexture(THREE, maxAnisotropy);
  const phoneScreenMat = new THREE.MeshStandardMaterial({
    map: phoneTex,
    emissive: 0xe3f2fd,
    emissiveMap: phoneTex,
    emissiveIntensity: 0.36,
    roughness: 0.14,
    metalness: 0.05,
  });
  const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.37, 0.73), phoneScreenMat);
  phoneScreen.position.z = 0.034;
  phoneGroup.add(phoneScreen);

  const pillSpeaker = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.016, 0.008), clipMat);
  pillSpeaker.position.set(0, 0.34, 0.036);
  phoneGroup.add(pillSpeaker);

  entries.push({
    id: 'phone',
    labelOffsetY: 0.48,
    group: phoneGroup,
    basePos: new THREE.Vector3(1.74, 1.44, 0.82),
    baseRot: new THREE.Euler(-0.06, -0.38, -0.08),
    phase: 4.5,
    speed: 1.45,
    ampY: 0.14,
    rotAmp: 0.07,
  });

  // Subtle decorative glossy bubbles matching the Pixar reference
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xe3f2fd,
    roughness: 0.05,
    metalness: 0.08,
    clearcoat: 1,
    transparent: true,
    opacity: 0.42,
  });
  const bubbleLeft = new THREE.Group();
  bubbleLeft.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 20), bubbleMat));
  entries.push({
    group: bubbleLeft,
    basePos: new THREE.Vector3(-1.14, 1.98, -0.22),
    baseRot: new THREE.Euler(0, 0, 0),
    phase: 0.9,
    speed: 1.1,
    ampY: 0.11,
    rotAmp: 0.03,
  });

  const bubbleTop = new THREE.Group();
  bubbleTop.add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), bubbleMat));
  entries.push({
    group: bubbleTop,
    basePos: new THREE.Vector3(-1.35, 3.12, -0.4),
    baseRot: new THREE.Euler(0, 0, 0),
    phase: 2.3,
    speed: 1.25,
    ampY: 0.13,
    rotAmp: 0.03,
  });

  return entries;
}
