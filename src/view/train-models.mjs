import {
  T, PI, TAU, BRIDGE_H, geo, box, cyl, sphere, mat, add, mergeRigid, cartoonVC, cargoVC
} from './materials.mjs';

import { originalCrateMaterials, originalMesh, originalPart } from './original-models.mjs';
export { preloadOriginalModels } from './original-models.mjs';

// 7 Distinct 3D Christmas Gift Silhouettes & Unique Toppers (crisp rim shadow + luminous lid contrast!)
function getGiftCargoGeometry(kind) {
  const k = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].includes(kind) ? kind : 'a';
  return geo('xmasGiftDistinctV4_' + k, () => {
    const g = new T.Group();
    const snowMat = mat('#ffffff', 0.28);
    const goldMat = mat('#ffd23f', 0.20);
    const goldHi = mat('#fff4b8', 0.16);
    const redMat = mat('#e52032', 0.26);
    const hollyMat = mat('#1ca642', 0.28);

    if (k === 'a') {
      // Ruby Red: Classic Square Gift Box + dark ruby base rim + slim gold ribbon & delicate bow
      const baseRim = mat('#a30e24', 0.45);
      const body = mat('#f51b3b', 0.26);
      const lid = mat('#ff546e', 0.20);
      add(g, box(0.45, 0.07, 0.45, 0.03), baseRim, 0, -0.21, 0);
      add(g, box(0.42, 0.30, 0.42, 0.055), body, 0, -0.06, 0);
      add(g, box(0.46, 0.115, 0.46, 0.042), lid, 0, 0.115, 0);
      add(g, box(0.48, 0.125, 0.078, 0.015), goldMat, 0, 0.118, 0);
      add(g, box(0.44, 0.32, 0.072, 0.015), goldMat, 0, -0.065, 0);
      add(g, sphere(), goldHi, 0, 0.20, 0, 0.056, 0.048, 0.056);
      add(g, box(0.115, 0.072, 0.068, 0.028), goldMat, -0.08, 0.215, 0, 1, 1, 1, 0, 0.26);
      add(g, box(0.115, 0.072, 0.068, 0.028), goldMat, 0.08, 0.215, 0, 1, 1, 1, 0, -0.26);
    } else if (k === 'b') {
      // Sunny Gold: Round Cylindrical Hatbox Gift + amber base rim + crimson waist + holly sprig
      const baseRim = mat('#b87400', 0.45);
      const body = mat('#ffb800', 0.24);
      const lid = mat('#ffe042', 0.18);
      add(g, cyl(0.24, 0.245, 0.065, 16), baseRim, 0, -0.21, 0);
      add(g, cyl(0.225, 0.218, 0.29, 16), body, 0, -0.06, 0);
      add(g, cyl(0.255, 0.255, 0.108, 16), lid, 0, 0.112, 0);
      add(g, cyl(0.234, 0.23, 0.076, 16), redMat, 0, -0.05, 0);
      add(g, box(0.125, 0.032, 0.068, 0.012), hollyMat, -0.052, 0.178, 0.01, 1, 1, 1, 0.45);
      add(g, box(0.125, 0.032, 0.068, 0.012), hollyMat, 0.052, 0.178, -0.01, 1, 1, 1, -0.45);
      add(g, sphere(), redMat, 0, 0.20, 0, 0.05, 0.05, 0.05);
    } else if (k === 'c') {
      // Sapphire Blue: 8-Sided Octagonal Jewel Box + deep navy base rim + bright white snowflake!
      const baseRim = mat('#0a3599', 0.45);
      const body = mat('#145eff', 0.24);
      const lid = mat('#4da0ff', 0.18);
      add(g, cyl(0.242, 0.248, 0.065, 8), baseRim, 0, -0.21, 0, 1, 1, 1, PI / 8);
      add(g, cyl(0.235, 0.22, 0.29, 8), body, 0, -0.06, 0, 1, 1, 1, PI / 8);
      add(g, cyl(0.26, 0.26, 0.108, 8), lid, 0, 0.114, 0, 1, 1, 1, PI / 8);
      for (let i = 0; i < 3; i++) {
        add(g, box(0.25, 0.04, 0.05, 0.012), snowMat, 0, 0.178, 0, 1, 1, 1, (i * PI) / 3);
      }
      add(g, sphere(), snowMat, 0, 0.192, 0, 0.048, 0.04, 0.048);
    } else if (k === 'd') {
      // Emerald Green: Rectangular Parcel Gift + deep pine base rim + slim red band + golden jingle bell!
      const baseRim = mat('#1d6e08', 0.45);
      const body = mat('#44bd0e', 0.24);
      const lid = mat('#72eb34', 0.18);
      add(g, box(0.49, 0.065, 0.38, 0.03), baseRim, 0, -0.21, 0);
      add(g, box(0.46, 0.29, 0.35, 0.055), body, 0, -0.06, 0);
      add(g, box(0.50, 0.108, 0.39, 0.042), lid, 0, 0.112, 0);
      add(g, box(0.082, 0.118, 0.412, 0.014), redMat, 0, 0.114, 0);
      add(g, box(0.078, 0.30, 0.372, 0.014), redMat, 0, -0.06, 0);
      add(g, sphere(), goldMat, 0, 0.212, 0, 0.07, 0.07, 0.07);
      add(g, sphere(), goldHi, 0, 0.265, 0, 0.028, 0.028, 0.028);
    } else if (k === 'e') {
      // Rose Pink: Soft Rounded Cushion/Pillow Gift Box + deep rose base rim + pearl button!
      const baseRim = mat('#b3366e', 0.45);
      const body = mat('#f56ea6', 0.24);
      const lid = mat('#ffa8ce', 0.18);
      add(g, box(0.45, 0.065, 0.45, 0.10), baseRim, 0, -0.205, 0);
      add(g, box(0.43, 0.29, 0.43, 0.13), body, 0, -0.058, 0);
      add(g, box(0.455, 0.11, 0.455, 0.11), lid, 0, 0.108, 0);
      add(g, box(0.068, 0.122, 0.465, 0.02), snowMat, 0, 0.112, 0);
      add(g, sphere(), snowMat, 0, 0.192, 0, 0.065, 0.044, 0.065);
      add(g, sphere(), goldHi, 0, 0.222, 0, 0.034, 0.03, 0.034);
    } else if (k === 'f') {
      // Warm Orange: Tapered Christmas Treat Box + burnt-orange base rim + golden star charm!
      const baseRim = mat('#ad3d00', 0.45);
      const body = mat('#ff6a0e', 0.24);
      const lid = mat('#ff9b42', 0.18);
      add(g, cyl(0.23, 0.24, 0.065, 4), baseRim, 0, -0.21, 0, 1, 1, 1, PI / 4);
      add(g, cyl(0.28, 0.21, 0.30, 4), body, 0, -0.06, 0, 1, 1, 1, PI / 4);
      add(g, box(0.445, 0.104, 0.445, 0.045), lid, 0, 0.114, 0);
      add(g, box(0.15, 0.048, 0.15, 0.015), goldMat, 0, 0.182, 0, 1, 1, 1, 0);
      add(g, box(0.15, 0.048, 0.15, 0.015), goldHi, 0, 0.186, 0, 1, 1, 1, PI / 4);
    } else {
      // Amethyst Purple: Domed Miniature Gift Chest + deep violet base rim + snow straps & gem!
      const baseRim = mat('#5217a6', 0.45);
      const body = mat('#9642ff', 0.24);
      const lid = mat('#c28aff', 0.18);
      add(g, box(0.46, 0.065, 0.38, 0.03), baseRim, 0, -0.21, 0);
      add(g, box(0.44, 0.23, 0.36, 0.045), body, 0, -0.09, 0);
      const dome = add(g, cyl(0.18, 0.18, 0.44, 12), lid, 0, 0.045, 0);
      dome.rotation.z = PI / 2;
      add(g, box(0.062, 0.30, 0.382, 0.015), snowMat, -0.13, -0.015, 0);
      add(g, box(0.062, 0.30, 0.382, 0.015), snowMat, 0.13, -0.015, 0);
      add(g, sphere(), goldHi, 0, 0.232, 0, 0.058, 0.058, 0.058);
    }

    const packed = mergeRigid(g);
    g.clear();
    return packed;
  });
}

export function getCargoGeometry(kind) {
  return getGiftCargoGeometry(kind);
}

export function getCargoMaterial(kind) {
  return cargoVC;
}

export function spawnCargoMesh(parent, kind, x = 0, y = 0, z = 0, scale = 1, ry = 0) {
  const mesh = new T.Mesh(getCargoGeometry(kind), getCargoMaterial(kind));
  mesh.name = 'gift_' + kind;
  mesh.position.set(x, y, z);
  mesh.scale.setScalar(scale);
  mesh.rotation.y = ry;
  parent.add(mesh);
  return mesh;
}

// X rotation from Unity's streamed Euler keys on Pivot/Snake_Head_Top.
const openDegrees = 17.611;
function deliveryProgress(opening, t) {
  t = Math.max(0, t);
  if (opening) {
    if (t >= 8 / 60) return 1;
    return (61077.898 * t - 12215.58) * t * t / (openDegrees - 90);
  }
  if (t >= 16 / 60) return 1;
  let degrees;
  if (t < 5 / 60) {
    degrees = (-377.609 * t + 73.424) * t * t + 17.32;
  } else {
    const u = t - 5 / 60;
    degrees = ((-23365.004 * u + 6413.456) * u + 4.37) * u + openDegrees;
  }
  return (degrees - 17.32) / (90 - 17.32);
}

export function buildLocomotive() {
  const root = new T.Group();
  root.name = 'SnakeHead_VO';
  root.add(originalMesh('headLower'));
  const jaw = new T.Group();
  jaw.name = 'Snake_Head_Top';
  jaw.position.set(0, 0.317018859, -0.400483811);
  const top = originalMesh('headUpper');
  top.position.copy(jaw.position).multiplyScalar(-1);
  jaw.add(top);
  const eyes = {};
  for (const state of ['Open', 'Closed', 'Stunned', 'StarPower', 'Judgy', 'Sad', 'Sleepy']) {
    const mesh = originalMesh('Eyes_' + state);
    mesh.position.copy(top.position);
    mesh.visible = state === 'Open';
    jaw.add(mesh);
    eyes[state] = mesh;
  }
  const tongue = originalMesh('Tongue');
  tongue.visible = false;
  root.add(tongue);

  // ── Christmas Decor on Snake ONLY (keeps core purple snake head/eyes/body 100% intact!) ──
  const hatRedMat = mat('#e52534', 0.36);
  const hatDarkRedMat = mat('#b81624', 0.42);
  const furWhiteMat = mat('#f8fcff', 0.72);
  const hollyGreenMat = mat('#1d9a3e', 0.34);
  const berryRedMat = mat('#ff2438', 0.22);
  const goldBellMat = mat('#ffd23f', 0.22);

  // 1. Jaunty 3D Santa Hat perched on the back crown of jaw (clear of Eyes_Open at z ∈ [0.095, 0.392]!)
  // Remember jaw pivot is (0, 0.317, -0.400) so root-space (0, 0.895, -0.15) = jaw-local (0, 0.578, +0.25)
  const santaHat = new T.Group();
  santaHat.name = 'Snake_SantaHat_Xmas';
  santaHat.position.set(0, 0.568, 0.23);
  santaHat.rotation.set(-0.22, 0, -0.10);

  // Plush white fur brim ring + sculpted cotton puffs around the rim
  const brimRing = new T.Mesh(geo('xmasHatBrimV1', () => new T.TorusGeometry(0.31, 0.085, 8, 20)), furWhiteMat);
  brimRing.rotation.x = PI / 2;
  santaHat.add(brimRing);
  const puffGeo = sphere();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    add(santaHat, puffGeo, furWhiteMat, Math.cos(a) * 0.31, 0.0, Math.sin(a) * 0.31, 0.095, 0.082, 0.095);
  }

  // Tapered curved crimson Santa cap drooping playfully toward back-right
  const capPivot = new T.Group();
  capPivot.position.set(0, 0.03, 0);
  santaHat.add(capPivot);
  add(capPivot, cyl(0.22, 0.30, 0.24, 14), hatRedMat, 0.0, 0.11, -0.02, 1, 1, 1, 0, -0.08, -0.16);
  add(capPivot, cyl(0.14, 0.22, 0.22, 14), hatRedMat, 0.05, 0.29, -0.10, 1, 1, 1, 0, -0.22, -0.34);
  add(capPivot, cyl(0.06, 0.14, 0.20, 12), hatDarkRedMat, 0.14, 0.42, -0.22, 1, 1, 1, 0, -0.48, -0.56);

  // Bouncy white pom-pom at the drooping tip
  const pomPivot = new T.Group();
  pomPivot.position.set(0.23, 0.44, -0.33);
  add(pomPivot, puffGeo, furWhiteMat, 0, 0, 0, 0.125, 0.125, 0.125);
  capPivot.add(pomPivot);

  // Festive holly sprig + 3 glossy berries tucked on front-left brim
  const holly = new T.Group();
  holly.position.set(-0.24, 0.06, 0.22);
  holly.rotation.set(0.25, -0.45, 0.25);
  add(holly, box(0.15, 0.035, 0.09, 0.015), hollyGreenMat, -0.06, 0, 0.02, 1, 1, 1, 0.38);
  add(holly, box(0.15, 0.035, 0.09, 0.015), hollyGreenMat, 0.06, 0, -0.01, 1, 1, 1, -0.35);
  add(holly, puffGeo, berryRedMat, 0, 0.03, 0.01, 0.042, 0.042, 0.042);
  add(holly, puffGeo, berryRedMat, -0.045, 0.025, 0.04, 0.038, 0.038, 0.038);
  add(holly, puffGeo, berryRedMat, 0.045, 0.025, 0.04, 0.038, 0.038, 0.038);
  santaHat.add(holly);
  jaw.add(santaHat);

  // 2. Cozy Red-and-White Striped Christmas Scarf around the neck collar (behind head at z ≈ -0.41)
  const scarf = new T.Group();
  scarf.name = 'Snake_Scarf_Xmas';
  scarf.position.set(0, 0.34, -0.40);
  // Alternating candy-red & snow-white wrap segments hugging back & side cheeks
  const collarSegs = [
    [-0.44, 0.00, 0.08, 0.14, 0.13, 0.20, hatRedMat],
    [-0.36, 0.01, -0.04, 0.18, 0.13, 0.14, furWhiteMat],
    [-0.18, 0.02, -0.08, 0.20, 0.13, 0.13, hatRedMat],
    [ 0.00, 0.02, -0.09, 0.20, 0.13, 0.13, furWhiteMat],
    [ 0.18, 0.02, -0.08, 0.20, 0.13, 0.13, hatRedMat],
    [ 0.36, 0.01, -0.04, 0.18, 0.13, 0.14, furWhiteMat],
    [ 0.44, 0.00, 0.08, 0.14, 0.13, 0.20, hatRedMat],
  ];
  for (const [sx, sy, sz, sw, sh, sd, sm] of collarSegs) {
    add(scarf, box(sw, sh, sd, 0.045), sm, sx, sy, sz);
  }
  // Tiny golden jingle bell clasp on the right-side knot + fluttering twin scarf tails
  add(scarf, puffGeo, goldBellMat, 0.46, -0.01, 0.02, 0.068, 0.068, 0.068);
  const scarfTail = new T.Group();
  scarfTail.position.set(0.47, -0.02, -0.03);
  add(scarfTail, box(0.12, 0.08, 0.16, 0.03), hatRedMat, 0.04, -0.04, -0.08, 1, 1, 1, 0.28);
  add(scarfTail, box(0.11, 0.07, 0.14, 0.025), furWhiteMat, 0.09, -0.09, -0.20, 1, 1, 1, 0.34);
  add(scarfTail, box(0.11, 0.07, 0.13, 0.025), hatDarkRedMat, 0.13, -0.13, -0.30, 1, 1, 1, 0.38);
  scarf.add(scarfTail);
  root.add(scarf);

  root.add(jaw);
  const aura = new T.Mesh(geo('star-aura', () => new T.TorusGeometry(0.54, 0.055, 6, 30)), mat('#ffd039'));
  aura.rotation.x = -PI / 2;
  aura.position.y = 0.10;
  aura.visible = false;
  root.add(aura);
  root.userData.aura = aura;
  let current = 'Open';
  let opening = false, started = -Infinity, from = 0;
  const openAngle = (openDegrees - 90) * PI / 180;
  function jawAngle(time) {
    const progress = deliveryProgress(opening, time - started);
    return from + ((opening ? openAngle : 0) - from) * progress;
  }
  root.userData.animateFace = (time, { hit, star, judgy = false, sad = false, sleepy = false, pickup = 0, reduced, delivering = false }) => {
    const blinking = !reduced && time % 3.65 > 3.51;
    const next = hit ? 'Stunned'
      : star ? 'StarPower'
      : sad ? 'Sad'
      : judgy ? 'Judgy'
      : blinking ? 'Closed'
      : sleepy ? 'Sleepy'
      : 'Open';
    if (next !== current) {
      eyes[current].visible = false;
      eyes[next].visible = true;
      current = next;
    }
    if (delivering !== opening) {
      from = jawAngle(time);
      started = time;
      opening = delivering;
    }
    const eating = -0.24 * Math.sin(PI * Math.min(1, Math.max(0, pickup)));
    jaw.rotation.x = reduced ? 0 : Math.min(eating, jawAngle(time));
    const mouthOpen = jaw.rotation.x < -0.14;
    tongue.visible = mouthOpen;
    if (mouthOpen && !reduced) {
      tongue.rotation.z = Math.sin(time * 22) * 0.08;
    }
    // Gentle playful Santa hat bob & scarf flutter!
    if (!reduced) {
      const sway = Math.sin(time * 4.2);
      const fast = Math.sin(time * 7.4);
      capPivot.rotation.z = -0.05 + sway * 0.085 + (hit ? fast * 0.14 : 0);
      capPivot.rotation.x = Math.cos(time * 3.6) * 0.055;
      pomPivot.scale.setScalar(1 + 0.06 * Math.sin(time * 6.0));
      scarfTail.rotation.y = 0.08 * Math.sin(time * 5.2);
      scarfTail.rotation.x = 0.06 * Math.cos(time * 4.4);
    }
  };
  return root;
}

export function getWagonGeometry() {
  return originalPart('tail').geometry;
}

export function getWagonMaterial() {
  return originalPart('tail').material;
}

export function createStationShell() {
  return originalMesh('crate9');
}

export function setStationShell(mesh, kind, capacity) {
  const slots = capacity === 6 ? 6 : 9;
  if (mesh.userData.kind === kind && mesh.userData.slots === slots) return;
  mesh.userData.kind = kind;
  mesh.userData.slots = slots;
  mesh.geometry = originalPart('crate' + slots).geometry;
  mesh.material = originalCrateMaterials(slots, kind);
}

function buildCrateGiftTrim(slots) {
  const zHalf = slots === 6 ? 0.488 : 0.730;
  const xHalf = 0.736;
  const g = new T.Group();
  const goldRib = mat('#ffd23f', 0.24);
  const goldHi = mat('#fff1a8', 0.18);
  const snowMat = mat('#f8fcff', 0.68);
  const hollyMat = mat('#1d9a3e', 0.34);
  const berryMat = mat('#ff2438', 0.22);

  // Satin golden vertical gift-wrap ribbon bands flush on all 4 outer faces (zero overlap with fruit wells!)
  for (const sz of [-zHalf, zHalf]) {
    add(g, box(0.19, 0.47, 0.036, 0.012), goldRib, 0, 0.535, sz);
    add(g, box(0.08, 0.48, 0.044, 0.01), goldHi, 0, 0.535, sz);
  }
  for (const sx of [-xHalf, xHalf]) {
    add(g, box(0.036, 0.47, 0.19, 0.012), goldRib, sx, 0.535, 0);
    add(g, box(0.044, 0.48, 0.08, 0.01), goldHi, sx, 0.535, 0);
  }

  // Sculpted Christmas gift bow + tiny holly accent on the front outer lip (+zHalf)
  add(g, box(0.14, 0.10, 0.10, 0.03), goldHi, 0, 0.80, zHalf - 0.01);
  add(g, box(0.17, 0.11, 0.11, 0.04), goldRib, -0.14, 0.82, zHalf - 0.01, 1, 1, 1, 0.25, 0.22);
  add(g, box(0.17, 0.11, 0.11, 0.04), goldRib, 0.14, 0.82, zHalf - 0.01, 1, 1, 1, -0.25, -0.22);
  add(g, box(0.12, 0.03, 0.07, 0.012), hollyMat, -0.09, 0.81, zHalf + 0.04, 1, 1, 1, 0.4);
  add(g, box(0.12, 0.03, 0.07, 0.012), hollyMat, 0.09, 0.81, zHalf + 0.04, 1, 1, 1, -0.4);
  add(g, sphere(), berryMat, 0, 0.82, zHalf + 0.06, 0.042, 0.042, 0.042);

  // Subtle fluffy snow puffs perched on the 4 outer corners of the gift crate rim
  for (const sx of [-0.67, 0.67]) {
    for (const sz of [-(zHalf - 0.06), zHalf - 0.06]) {
      add(g, sphere(), snowMat, sx, 0.80, sz, 0.11, 0.055, 0.11);
    }
  }
  const packed = mergeRigid(g);
  g.clear();
  return packed;
}

export function buildStationCar(kind) {
  const group = new T.Group();
  const shell = originalMesh('crate9');
  group.add(shell);
  const trimGeo9 = geo('crateGiftTrim9V1', () => buildCrateGiftTrim(9));
  const trimGeo6 = geo('crateGiftTrim6V1', () => buildCrateGiftTrim(6));
  const trimMesh = new T.Mesh(trimGeo9, cartoonVC);
  group.add(trimMesh);
  const wells = Array.from({ length: 9 }, () => {
    const fruit = spawnCargoMesh(group, kind, 0, 0, 0, 0.65);
    fruit.visible = false;
    return fruit;
  });
  const materials = {
    6: originalCrateMaterials(6, kind),
    9: originalCrateMaterials(9, kind)
  };
  let slots;
  group.userData.wells = wells;
  group.userData.setCapacity = capacity => {
    const next = capacity === 6 ? 6 : 9;
    if (slots === next) return slots;
    slots = next;
    shell.geometry = originalPart('crate' + slots).geometry;
    shell.material = materials[slots];
    trimMesh.geometry = slots === 6 ? trimGeo6 : trimGeo9;
    for (let i = 0; i < wells.length; i++) {
      const x = (i % 3 - 1) * 0.76;
      const z = (slots === 6 ? 0.375 : 0.75) - Math.floor(i / 3) * 0.75 - 0.012;
      wells[i].position.set(x * 0.53, 0.29 + 0.6 * 0.53, z * 0.53);
      if (i >= slots) wells[i].visible = false;
    }
    return slots;
  };
  group.userData.setCapacity(9);
  return group;
}

/**
 * Clean Architectural Toy-Diorama Railway Tracks!
 * Soft muted pale-oak sleepers (low contrast = zero zebra noise!) + sleek gleaming steel rails
 * so the track graph reads like a clean Nintendo / Railbound puzzle board!
 */
export function addRailwayTracks(solidGroup, lines) {
  const sleeperMat = mat('#cfc2ab', 0.82);
  const sleeperHi = mat('#d9ceb9', 0.78);
  const railMat = mat('#7c8fa6', 0.22);
  const railTop = mat('#eef5fc', 0.15);
  const sleeperGeo = box(0.54, 0.030, 0.095, 0.015);

  for (const seg of lines) {
    const len = Math.sqrt(seg.dd);
    if (len < 0.04) continue;
    const yaw = Math.atan2(seg.dx, seg.dz);
    const mx = seg.x + seg.dx * 0.5;
    const mz = seg.z + seg.dz * 0.5;

    const railGeo = new T.BoxGeometry(0.056, 0.036, len + 0.05);
    const railCapGeo = new T.BoxGeometry(0.032, 0.014, len + 0.05);
    const nx = -seg.dz / len;
    const nz = seg.dx / len;
    for (const side of [-0.19, 0.19]) {
      add(solidGroup, railGeo, railMat, mx + nx * side, 0.026, mz + nz * side, 1, 1, 1, yaw);
      add(solidGroup, railCapGeo, railTop, mx + nx * side, 0.046, mz + nz * side, 1, 1, 1, yaw);
    }

    const step = 0.30;
    const count = Math.max(1, Math.round(len / step));
    for (let i = 0; i < count; i++) {
      const f = (i + 0.5) / count;
      add(solidGroup, sleeperGeo, i % 2 ? sleeperMat : sleeperHi, seg.x + seg.dx * f, 0.011, seg.z + seg.dz * f, 1, 1, 1, yaw);
    }
  }
}

/**
 * Shared smooth broad-crowned arch height profile for 3D bridges & train elevation:
 * Flat high crown over the full underpass lane (|z| <= 0.34) so snakes passing underneath
 * are 100% hidden with generous vertical clearance, then smooth cosine slope flush to y=0 at |z|=1.0!
 */
export function bridgeArchCurve(distFromCenter) {
  const u = Math.max(0, Math.min(1, Math.abs(distFromCenter)));
  const w = Math.max(0, Math.min(1, (u - 0.34) / 0.66));
  return 0.5 * (1 + Math.cos(PI * w));
}

/**
 * Seamless Continuous Extruded 3D Snacky Dash Arched Bridge (spans z ∈ [-1.24, +1.24])!
 * Matches bridge.webp (smooth warm peach-sand deck flush with adjacent road cells +
 * twin continuous leafy-green arched side walls/guardrails anchored cleanly into the grass curbs)
 * and lift.webp (golden-yellow arched deck + tangerine-orange guardrails with flared foot tabs).
 */
export function getArchedBridgeGeometry(dynamic = false) {
  const key = dynamic ? 'archedBridgeLiftXmasV4' : 'archedBridgeStaticXmasV4';
  return geo(key, () => {
    const g = new T.Group();
    // Christmas Sleigh Bridge: Gingerbread-wood deck + evergreen snowy guardrails (static)
    // or Golden Sleigh-runner deck + candy-crimson snowy guardrails (dynamic switch bridge)!
    const deckMat = mat(dynamic ? '#ffd83d' : '#e6b17a', 0.42);
    const deckUnderMat = mat(dynamic ? '#d99808' : '#b87b44', 0.54);
    const railSideMat = mat(dynamic ? '#d92632' : '#1b7a3d', 0.42);
    const railTopMat = mat('#f8fcff', 0.55); // Lush snow-capped guardrail tops!
    const footMat = mat(dynamic ? '#9e1420' : '#13592c', 0.52);
    const goldBaubleMat = mat('#ffd23f', 0.22);
    const redBaubleMat = mat('#ff2e44', 0.24);

    const N = 28;
    const halfApron = 1.24;
    const halfRail = 1.20;

    const yDeckTop = z => {
      const a = Math.abs(z);
      if (a >= 1.0) {
        const t = Math.min(1, (a - 1.0) / (halfApron - 1.0));
        return 0.024 * (1 - t) + 0.005 * t;
      }
      return bridgeArchCurve(a) * BRIDGE_H + 0.024;
    };

    const yArchUnder = (z, thickness) => {
      const a = Math.abs(z);
      const raw = Math.max(0.0, yDeckTop(z) - thickness);
      if (a <= 0.58) return raw;
      if (a >= 0.72) return 0.0;
      const t = (a - 0.58) / 0.14;
      const smooth = t * t * (3 - 2 * t);
      return raw * (1 - smooth);
    };

    const yRailTop = z => {
      const a = Math.abs(z);
      if (a <= 1.0) {
        return yDeckTop(z) + 0.23 + 0.05 * bridgeArchCurve(a);
      }
      const t = Math.min(1, (a - 1.0) / (halfRail - 1.0));
      return 0.254 * (1 - t) + 0.228 * t;
    };

    // Helper: extrude a 2D (z, y) side profile across width along X (centered at X=0)
    const extrudeSpan = (shape, width, bevel = 0) => {
      const eg = new T.ExtrudeGeometry(shape, {
        depth: width,
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 1,
        curveSegments: 1
      });
      eg.translate(0, 0, -width * 0.5);
      eg.rotateY(PI / 2);
      return eg;
    };

    // 1. Seamless Continuous Warm Peach-Sand Arched Road Deck (zero vertical plank seams!)
    const deckShape = new T.Shape();
    for (let i = 0; i <= N; i++) {
      const z = -halfApron + (2 * halfApron * i) / N;
      const y = yDeckTop(z);
      if (i === 0) deckShape.moveTo(z, y);
      else deckShape.lineTo(z, y);
    }
    for (let i = N; i >= 0; i--) {
      const z = -halfApron + (2 * halfApron * i) / N;
      const y = Math.min(yDeckTop(z) - 0.004, yArchUnder(z, 0.14));
      deckShape.lineTo(z, Math.max(0.0, y));
    }
    deckShape.closePath();
    add(g, extrudeSpan(deckShape, 0.96, 0), deckMat, 0, 0, 0);

    // Subtle darker underside arch soffit lip so the tunnel opening reads cleanly from 3D angle
    const underShape = new T.Shape();
    const uSpan = 0.64;
    for (let i = 0; i <= 14; i++) {
      const z = -uSpan + (2 * uSpan * i) / 14;
      const y = yArchUnder(z, 0.125);
      if (i === 0) underShape.moveTo(z, y);
      else underShape.lineTo(z, y);
    }
    for (let i = 14; i >= 0; i--) {
      const z = -uSpan + (2 * uSpan * i) / 14;
      const y = Math.max(0.0, yArchUnder(z, 0.165));
      underShape.lineTo(z, y);
    }
    underShape.closePath();
    add(g, extrudeSpan(underShape, 0.94, 0), deckUnderMat, 0, 0, 0);

    // 2. Twin Continuous Leafy-Green (or Tangerine-Orange) Sculpted Arched Guardrails & Piers
    const railShape = new T.Shape();
    for (let i = 0; i <= N; i++) {
      const z = -halfRail + (2 * halfRail * i) / N;
      const y = yRailTop(z);
      if (i === 0) railShape.moveTo(z, y);
      else railShape.lineTo(z, y);
    }
    for (let i = N; i >= 0; i--) {
      const z = -halfRail + (2 * halfRail * i) / N;
      const y = yArchUnder(z, 0.18);
      railShape.lineTo(z, Math.max(0.0, y));
    }
    railShape.closePath();
    const railGeo = extrudeSpan(railShape, 0.155, 0.014);

    // Sunlit top highlight ribbon along the curved top of each guardrail (exact bridge.webp look!)
    const capShape = new T.Shape();
    for (let i = 0; i <= N; i++) {
      const z = -halfRail + (2 * halfRail * i) / N;
      const y = yRailTop(z) + 0.022;
      if (i === 0) capShape.moveTo(z, y);
      else capShape.lineTo(z, y);
    }
    for (let i = N; i >= 0; i--) {
      const z = -halfRail + (2 * halfRail * i) / N;
      const y = yRailTop(z) - 0.048;
      capShape.lineTo(z, y);
    }
    capShape.closePath();
    const capGeo = extrudeSpan(capShape, 0.145, 0);

    for (const sx of [-0.54, 0.54]) {
      add(g, railGeo, railSideMat, sx, 0, 0);
      add(g, capGeo, railTopMat, sx, 0, 0);
    }

    // Flared anchor feet + glowing Christmas ornament finials on the 4 outer corners!
    if (dynamic) {
      for (const sx of [-0.58, 0.58]) {
        for (const sz of [-1.02, 1.02]) {
          add(g, box(0.24, 0.22, 0.26, 0.03), footMat, sx, 0.11, sz);
          add(g, box(0.22, 0.06, 0.24, 0.025), railTopMat, sx, 0.24, sz);
          add(g, sphere(), goldBaubleMat, sx, 0.33, sz, 0.085, 0.085, 0.085);
        }
      }
    } else {
      for (const sx of [-0.55, 0.55]) {
        for (const sz of [-1.06, 1.06]) {
          add(g, box(0.18, 0.20, 0.24, 0.025), footMat, sx, 0.10, sz);
          add(g, sphere(), redBaubleMat, sx, 0.29, sz, 0.08, 0.08, 0.08);
          add(g, sphere(), goldBaubleMat, sx, 0.36, sz, 0.036, 0.036, 0.036);
        }
      }
    }

    const packed = mergeRigid(g);
    g.clear();
    return packed;
  });
}

function makeUArchProfile(ri, ro, legH, arcSegs = 10) {
  const sh = new T.Shape();
  sh.moveTo(-ro, 0);
  sh.lineTo(-ro, legH);
  for (let i = 0; i <= arcSegs; i++) {
    const a = PI - (PI * i) / arcSegs;
    sh.lineTo(Math.cos(a) * ro, legH + Math.sin(a) * ro);
  }
  sh.lineTo(ro, 0);
  sh.lineTo(ri, 0);
  sh.lineTo(ri, legH);
  for (let i = 0; i <= arcSegs; i++) {
    const a = (PI * i) / arcSegs;
    sh.lineTo(Math.cos(a) * ri, legH + Math.sin(a) * ri);
  }
  sh.lineTo(-ri, 0);
  sh.closePath();
  return sh;
}

function extrudeUArch(ri, ro, legH, depth) {
  const g = new T.ExtrudeGeometry(makeUArchProfile(ri, ro, legH, 10), {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 1,
    curveSegments: 1
  });
  g.translate(0, 0, -depth * 0.5);
  return g;
}

/**
 * Inverted-U Half-Pipe 90° Curved Switching Turnout (connects East +X <-> South +Z, tileType 43).
 * Grounded legs at y=0, open bottom archway (inner clearance y=0.90) so the snake glides
 * cleanly INSIDE the curved orange canopy — exact match to TileCov_Path_Turnout_Left / Tube_90_Prefab!
 */
export function getTurnoutElbowGeometry() {
  return geo('turnoutElbowHalfPipeXmasV4', () => {
    const g = new T.Group();
    const bodyMat = mat('#d92632', 0.28);
    const cuffMat = mat('#ffcf33', 0.24);
    const snowMat = mat('#f8fcff', 0.62);

    // Swept inverted-U cross-section along quarter-circle around inner corner (0.58, 0.58)
    const ri = 0.44, ro = 0.55, legH = 0.46, arcSegs = 10;
    const prof = [];
    prof.push([-ro, 0], [-ro, legH]);
    for (let i = 1; i < arcSegs; i++) {
      const a = PI - (PI * i) / arcSegs;
      prof.push([Math.cos(a) * ro, legH + Math.sin(a) * ro]);
    }
    prof.push([ro, legH], [ro, 0]);
    prof.push([ri, 0], [ri, legH]);
    for (let i = 1; i < arcSegs; i++) {
      const a = (PI * i) / arcSegs;
      prof.push([Math.cos(a) * ri, legH + Math.sin(a) * ri]);
    }
    prof.push([-ri, legH], [-ri, 0]);

    const S = 14, R = 0.58, M = prof.length;
    const positions = [];
    const indices = [];
    for (let s = 0; s <= S; s++) {
      const th = (s / S) * (PI / 2);
      const cs = Math.cos(th), sn = Math.sin(th);
      for (let j = 0; j < M; j++) {
        const [u, y] = prof[j];
        const rad = R + u;
        positions.push(R - rad * cs, y, R - rad * sn);
      }
    }
    for (let s = 0; s < S; s++) {
      const rowA = s * M, rowB = (s + 1) * M;
      for (let j = 0; j < M; j++) {
        const jn = (j + 1) % M;
        indices.push(rowA + j, rowB + jn, rowA + jn);
        indices.push(rowA + j, rowB + j, rowB + jn);
      }
    }
    const sweepGeo = new T.BufferGeometry();
    sweepGeo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    sweepGeo.setIndex(indices);
    sweepGeo.computeVertexNormals();
    add(g, sweepGeo, bodyMat, 0, 0, 0);

    // Chunky festive gold inverted-U collar flanges + snow-cap top crest along the curved canopy
    const cuffGeo = extrudeUArch(0.43, 0.62, legH, 0.14);
    add(g, cuffGeo, cuffMat, 0.56, 0, 0, 1, 1, 1, PI / 2);
    add(g, cuffGeo, cuffMat, 0, 0, 0.56, 1, 1, 1, 0);
    for (let i = 1; i <= 5; i++) {
      const th = (i / 6) * (PI / 2);
      add(g, sphere(), snowMat, R - R * Math.cos(th), legH + ro + 0.01, R - R * Math.sin(th), 0.13, 0.06, 0.13);
    }

    const packed = mergeRigid(g);
    g.clear();
    return packed;
  });
}

/**
 * Inverted-U Half-Pipe Straight Switching Turnout (connects North -Z <-> South +Z, tileType 40/42).
 * Christmas Santa-Red & Gold sleigh canopy topped with fluffy snow ridge!
 */
export function getTurnoutStraightGeometry() {
  return geo('turnoutStraightHalfPipeXmasV4', () => {
    const g = new T.Group();
    const bodyMat = mat('#d92632', 0.28);
    const cuffMat = mat('#ffcf33', 0.24);
    const snowMat = mat('#f8fcff', 0.62);
    const legH = 0.46;
    add(g, extrudeUArch(0.44, 0.55, legH, 1.12), bodyMat, 0, 0, 0);
    const cuffGeo = extrudeUArch(0.43, 0.62, legH, 0.14);
    add(g, cuffGeo, cuffMat, 0, 0, -0.54);
    add(g, cuffGeo, cuffMat, 0, 0, 0.54);
    add(g, box(0.24, 0.09, 0.96, 0.04), snowMat, 0, legH + 0.55, 0);
    const packed = mergeRigid(g);
    g.clear();
    return packed;
  });
}
