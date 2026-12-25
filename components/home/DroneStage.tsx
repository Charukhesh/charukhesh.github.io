"use client";

import type * as T from "three";
import { besideText, contactShadow, fader, useStage, type Frame, type Kit } from "./stage";

interface Props {
  /** 0 take-off, 1 the mission, 2 landing */
  chapter: number;
  paused?: boolean;
  label: string;
}

/**
 * A small quadcopter built in code, in the same white, graphite and blue as the arm.
 * It takes off, flies a mapping run with a payload drop, and lands.
 */
function buildDrone({ THREE, RoundedBox, scene, camera }: Kit) {
  const blue = 0x0071e3;
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf4f4f6, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x24252a, roughness: 0.34, metalness: 0.75 });
  const ring = new THREE.MeshStandardMaterial({ color: blue, emissive: blue, emissiveIntensity: 0.4, roughness: 0.3 });
  const flat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });

  const add = (parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // the aircraft
  const drone = new THREE.Group();
  scene.add(drone);
  add(drone, new RoundedBox(0.62, 0.2, 0.46, 5, 0.09), white);
  add(drone, new RoundedBox(0.3, 0.09, 0.26, 4, 0.04), dark, 0, 0.13, 0);
  add(drone, new THREE.TorusGeometry(0.09, 0.011, 12, 48), ring, 0, 0.18, 0).rotation.x = Math.PI / 2;
  // camera under the nose
  add(drone, new THREE.SphereGeometry(0.085, 24, 24), dark, 0.24, -0.15, 0);
  add(drone, new THREE.SphereGeometry(0.035, 16, 16), ring, 0.29, -0.19, 0);

  const rotors: T.Group[] = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const end = new THREE.Vector3(sx * 0.56, 0.04, sz * 0.52);
      const arm = add(drone, new THREE.CylinderGeometry(0.035, 0.045, end.length(), 16), dark, end.x / 2, end.y / 2, end.z / 2);
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().normalize());
      add(drone, new THREE.CylinderGeometry(0.075, 0.085, 0.13, 32), white, end.x, end.y + 0.02, end.z);
      add(drone, new THREE.TorusGeometry(0.078, 0.008, 12, 48), ring, end.x, end.y + 0.03, end.z).rotation.x = Math.PI / 2;
      const rotor = new THREE.Group();
      rotor.position.set(end.x, end.y + 0.11, end.z);
      add(rotor, new THREE.CircleGeometry(0.34, 48), flat(0x8e8e93, 0.12)).rotation.x = -Math.PI / 2;
      add(rotor, new RoundedBox(0.66, 0.008, 0.045, 2, 0.004), dark);
      drone.add(rotor);
      rotors.push(rotor);
    }
    // landing skids
    for (const sz of [-1, 1]) add(drone, new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8), dark, sx * 0.18, -0.2, sz * 0.19);
  }
  for (const sz of [-1, 1]) add(drone, new THREE.CylinderGeometry(0.018, 0.018, 0.56, 8), dark, 0, -0.33, sz * 0.19).rotation.z = Math.PI / 2;
  drone.scale.setScalar(1.05);
  /** height of the body when it stands on the ground */
  const GROUND = 0.37;

  const shadow = contactShadow(THREE, 2.2);
  scene.add(shadow);

  // where it takes off from
  const pad = new THREE.Vector3(-1.75, 0, 0.85);
  add(scene, new THREE.CylinderGeometry(0.62, 0.66, 0.05, 64), dark, pad.x, 0.025, pad.z);
  add(scene, new THREE.TorusGeometry(0.5, 0.012, 12, 80), ring, pad.x, 0.055, pad.z).rotation.x = Math.PI / 2;

  // the ground it maps, one tile at a time
  const field = new THREE.Group();
  scene.add(field);
  const COLS = 6;
  const ROWS = 4;
  const TILE = 0.52;
  const origin = new THREE.Vector3(-0.9, 0.01, -1.2);
  const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const tile = add(field, new THREE.PlaneGeometry(TILE - 0.045, TILE - 0.045), flat(blue, 0), origin.x + col * TILE, origin.y, origin.z + row * TILE);
    tile.rotation.x = -Math.PI / 2;
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(tile.geometry),
      new THREE.LineBasicMaterial({ color: 0x8e8e93, transparent: true, opacity: 0.28 })
    );
    tile.add(edge);
    return { tile, x: tile.position.x, z: tile.position.z, seen: 0 };
  });

  // what it is looking for, and what it drops there
  const target = new THREE.Vector3(origin.x + 3 * TILE, 0, origin.z + 2 * TILE);
  const mark = new THREE.Group();
  add(mark, new THREE.TorusGeometry(0.2, 0.016, 12, 64), flat(blue, 1), target.x, 0.04, target.z).rotation.x = Math.PI / 2;
  add(mark, new THREE.CircleGeometry(0.05, 24), flat(blue, 1), target.x, 0.04, target.z).rotation.x = -Math.PI / 2;
  scene.add(mark);
  const showMark = fader(mark);
  const line = add(scene, new THREE.CylinderGeometry(0.006, 0.006, 1, 8), dark);
  const box = add(scene, new RoundedBox(0.2, 0.15, 0.2, 3, 0.03), dark);
  add(box, new RoundedBox(0.21, 0.035, 0.21, 2, 0.01), ring);

  // the survey: back and forth over the field
  const passes: T.Vector3[] = [];
  for (let row = 0; row < ROWS; row += 1) {
    const z = origin.z + row * TILE;
    const ends = [origin.x, origin.x + (COLS - 1) * TILE];
    if (row % 2) ends.reverse();
    passes.push(new THREE.Vector3(ends[0], 1.25, z), new THREE.Vector3(ends[1], 1.25, z));
  }
  const survey = new THREE.CatmullRomCurve3(passes, false, "catmullrom", 0.08);

  const above = (p: T.Vector3, y: number) => new THREE.Vector3(p.x, y, p.z);
  const smooth = (t: number) => THREE.MathUtils.smootherstep(t, 0, 1);
  const between = (a: T.Vector3, b: T.Vector3, t: number) => a.clone().lerp(b, smooth(t));

  /** Where the aircraft is, and how far the line is let out, during one mission. */
  const SURVEY = 13;
  const LOOP = 24;
  const mission = (t: number) => {
    let winch = 0;
    let dropped = false;
    let at: T.Vector3;
    const start = passes[0];
    const last = passes[passes.length - 1];
    const drop = above(target, 1.35);
    if (t < SURVEY) at = survey.getPointAt(t / SURVEY);
    else if (t < 16) at = between(last, drop, (t - SURVEY) / 3);
    else if (t < 21) {
      at = drop;
      winch = t < 18.5 ? smooth((t - 16) / 2.3) : 1 - smooth((t - 18.8) / 2);
      dropped = t >= 18.5;
    } else {
      at = between(drop, start, (t - 21) / 3);
      dropped = true;
    }
    return { at, winch, dropped };
  };

  const at = new THREE.Vector3(pad.x, GROUND, pad.z);
  const velocity = new THREE.Vector3();
  const look = new THREE.Vector3(-0.3, 0.9, 0);
  const cam = { az: 0.42, h: 2.9, d: 7.4, zoom: 1, lift: 0 };
  // camera per chapter: [azimuth, height, distance, lookAt]
  const views: [number, number, number, [number, number, number]][] = [
    [0.42, 2.9, 7.4, [-0.45, 0.85, 0.2]],
    [0.3, 4.9, 9.2, [0.15, 0.35, -0.1]],
    [0.45, 2.6, 6.8, [-0.9, 0.55, 0.3]]
  ];
  let spin = 1;
  let missionAt = 0;

  return ({ chapter, time, since, delta, ease, still, width, height }: Frame) => {
    let goal: T.Vector3;
    let winch = 0;
    let dropped = false;
    if (chapter === 0) {
      // lift off the pad and hold
      const up = still ? 1 : smooth(since / 3.5);
      goal = new THREE.Vector3(pad.x + 0.9 * up, GROUND + 1.0 * up + Math.sin(time * 1.1) * 0.035 * up, pad.z - 0.35 * up);
    } else if (chapter === 1) {
      missionAt = still ? 17.9 : since % LOOP;
      const state = mission(missionAt);
      goal = state.at;
      winch = state.winch;
      dropped = state.dropped;
    } else {
      const down = still ? 1 : smooth((since - 1.2) / 3);
      goal = new THREE.Vector3(pad.x, THREE.MathUtils.lerp(1.3, GROUND, down), pad.z);
    }

    const before = at.clone();
    at.lerp(goal, still ? 1 : 1 - Math.exp(-delta * 3.2));
    if (delta > 0) velocity.lerp(at.clone().sub(before).divideScalar(delta), 0.08);
    else velocity.set(0, 0, 0);
    drone.position.copy(at);
    // lean a little into the direction of travel
    drone.rotation.z = THREE.MathUtils.clamp(-velocity.x * 0.09, -0.14, 0.14);
    drone.rotation.x = THREE.MathUtils.clamp(velocity.z * 0.09, -0.14, 0.14);

    const landed = chapter === 2 && at.y < GROUND + 0.03;
    spin += ((landed ? 0 : 1) - spin) * ease;
    rotors.forEach((rotor, i) => (rotor.rotation.y += delta * 19 * spin * (i % 3 ? -1 : 1)));

    shadow.position.set(at.x, 0.07, at.z);
    const lift = THREE.MathUtils.clamp((at.y - GROUND) / 1.6, 0, 1);
    shadow.scale.setScalar(1 + lift * 0.35);
    (shadow.material as T.MeshBasicMaterial).opacity = 1 - lift * 0.45;

    // tiles fill in as the camera passes over them, and stay for the landing
    for (const cell of tiles) {
      let wanted = 0;
      if (chapter === 2) wanted = 1;
      if (chapter === 1) {
        if (still) wanted = 1;
        else {
          if (missionAt < 0.2) cell.seen = 0;
          if (Math.hypot(at.x - cell.x, at.z - cell.z) < 0.34 && missionAt < SURVEY) cell.seen = 1;
          if (missionAt >= SURVEY) cell.seen = 1;
          wanted = cell.seen;
        }
      }
      const material = cell.tile.material as T.MeshBasicMaterial;
      material.opacity += (wanted * 0.13 - material.opacity) * ease;
    }

    // the target shows once the survey has passed over it
    showMark(chapter === 1 && (still || missionAt > 7), ease);

    // line and payload
    const hang = at.y - 0.42;
    const boxY = dropped ? 0.085 : THREE.MathUtils.lerp(hang, 0.085, winch);
    box.position.set(dropped ? target.x : at.x, boxY, dropped ? target.z : at.z);
    box.visible = chapter === 1;
    const length = THREE.MathUtils.lerp(0.08, at.y - 0.3, winch);
    line.visible = chapter === 1 && winch > 0.02;
    line.scale.y = length;
    line.position.set(at.x, at.y - 0.2 - length / 2, at.z);

    // camera
    const [az, camHeight, distance, lookAt] = views[chapter];
    // fit the scene beside the words on wide screens, and above them on phones
    const beside = besideText(width, camera.aspect, [2.1, 2.7, 2.4][chapter], distance);
    const phone = Math.max(1, 1.2 / camera.aspect) * (chapter === 2 ? 1.12 : 1);
    cam.zoom += ((beside ? beside.zoom : phone) - cam.zoom) * ease;
    const narrow = cam.zoom;
    cam.az += (az - cam.az) * ease;
    cam.h += (camHeight - cam.h) * ease;
    cam.d += (distance - cam.d) * ease;
    look.lerp(new THREE.Vector3(...lookAt), ease);
    camera.position.set(
      look.x + Math.sin(cam.az) * cam.d * narrow,
      cam.h * (narrow > 1 ? 1 + (narrow - 1) * 0.6 : 1),
      Math.cos(cam.az) * cam.d * narrow
    );
    camera.lookAt(look);
    // on phones the results are a tall block of text, so the landing sits higher
    cam.lift += ((!beside && chapter === 2 ? 0.15 : 0) - cam.lift) * ease;
    camera.setViewOffset(width, height, beside ? beside.shiftX * width : 0, cam.lift * height, width, height);
  };
}

export default function DroneStage({ chapter, paused = false, label }: Props) {
  const { hostRef, failed } = useStage(buildDrone, chapter, paused);

  return (
    <div ref={hostRef} className="stage" role="img" aria-label={label}>
      {failed && <p className="stage__fallback">3D view needs WebGL, which this browser has turned off.</p>}
    </div>
  );
}
