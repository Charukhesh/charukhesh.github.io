"use client";

import type * as T from "three";
import { besideText, contactShadow, fader, useStage, type Kit, type Frame } from "./stage";

interface Props {
  /** 0 hero, 1 see, 2 plan, 3 keep clear, 4 recover */
  chapter: number;
  paused?: boolean;
  label: string;
}

/**
 * One procedurally built arm that stays on screen while the page scrolls.
 * Each chapter changes what is around it: objects, candidate paths, an obstacle, a knock.
 */
function buildArm({ THREE, RoundedBox: RoundedBoxGeometry, scene, camera }: Kit) {
  const shell = () =>
    new THREE.MeshPhysicalMaterial({ color: 0xf4f4f6, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const graphite = () => new THREE.MeshStandardMaterial({ color: 0x24252a, roughness: 0.34, metalness: 0.75 });
  const blue = 0x0071e3;
  const ring = new THREE.MeshStandardMaterial({ color: blue, emissive: blue, emissiveIntensity: 0.4, roughness: 0.3 });
  const lens = ring.clone();
  const white = shell();
  const dark = graphite();

  const add = (parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0): T.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const cylinder = (radius: number, height: number, bevelTop = radius) =>
    new THREE.CylinderGeometry(bevelTop, radius, height, 64);
  /** A joint housing lying along the x axis, with a lit ring on each face. */
  const joint = (parent: T.Group, radius: number, width: number, ring: T.Material, y = 0) => {
    add(parent, cylinder(radius, width), dark, 0, y, 0).rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      add(parent, cylinder(radius * 0.82, 0.04), white, side * (width / 2 + 0.02), y, 0).rotation.z = Math.PI / 2;
      add(parent, new THREE.TorusGeometry(radius * 0.52, 0.014, 16, 64), ring, side * (width / 2 + 0.045), y, 0).rotation.y =
        Math.PI / 2;
    }
  };

  const SHOULDER_Y = 0.62;
  const L1 = 1.45;
  const L2 = 1.25;

  const robot = new THREE.Group();
  scene.add(robot);

  add(robot, cylinder(0.72, 0.14, 0.68), dark, 0, 0.07, 0);
  add(robot, new THREE.TorusGeometry(0.6, 0.012, 16, 96), ring, 0, 0.145, 0).rotation.x = Math.PI / 2;

  const yaw = new THREE.Group();
  robot.add(yaw);
  add(yaw, cylinder(0.46, 0.34, 0.38), white, 0, 0.31, 0);

  const shoulder = new THREE.Group();
  shoulder.position.y = SHOULDER_Y;
  yaw.add(shoulder);
  joint(shoulder, 0.3, 0.62, ring);
  add(shoulder, new THREE.CapsuleGeometry(0.17, L1 - 0.3, 12, 40), white, 0, L1 / 2, 0);

  const elbow = new THREE.Group();
  elbow.position.y = L1;
  shoulder.add(elbow);
  joint(elbow, 0.23, 0.52, ring);
  add(elbow, new THREE.CapsuleGeometry(0.13, L2 - 0.3, 12, 40), white, 0, L2 / 2, 0);

  const wrist = new THREE.Group();
  wrist.position.y = L2;
  elbow.add(wrist);
  joint(wrist, 0.15, 0.34, ring);
  add(wrist, cylinder(0.11, 0.2), white, 0, 0.2, 0);
  add(wrist, new RoundedBoxGeometry(0.46, 0.12, 0.18, 4, 0.04), dark, 0, 0.34, 0);
  const fingers = [-1, 1].map((side) =>
    add(wrist, new RoundedBoxGeometry(0.06, 0.3, 0.1, 3, 0.025), white, side * 0.16, 0.54, 0)
  );
  // wrist camera
  add(wrist, new RoundedBoxGeometry(0.2, 0.16, 0.14, 4, 0.04), dark, 0, 0.2, -0.17);
  add(wrist, cylinder(0.045, 0.03), lens, 0, 0.29, -0.17);

  /** World position for a point given as radius from the base, heading and height. */
  const polar = (radius: number, heading: number, y: number) =>
    new THREE.Vector3(Math.sin(heading) * radius, y, Math.cos(heading) * radius);
  const solid = (color: number, opacity = 1) =>
    new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  const stroke = (color: number, opacity = 1) =>
    new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  const lineThrough = (points: T.Vector3[], material: T.Material, parent: T.Object3D) => {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
    parent.add(line);
    return line;
  };
  // WebGL lines are one pixel wide, so the paths that matter are thin tubes
  const tube = (curve: T.Curve<T.Vector3>) => new THREE.TubeGeometry(curve, 48, 0.014, 8);
  const group = () => {
    const g = new THREE.Group();
    g.visible = false;
    scene.add(g);
    return g;
  };

  // things on the table: a cup, a block and a plate
  const objects = group();
  const cupAt = polar(1.75, 0.7, 0.17);
  const blockAt = polar(2.05, 1.4, 0.13);
  const plateAt = polar(1.5, 2.05, 0.035);
  add(objects, cylinder(0.14, 0.34), white, cupAt.x, cupAt.y, cupAt.z);
  add(objects, new RoundedBoxGeometry(0.3, 0.26, 0.3, 4, 0.05), dark, blockAt.x, blockAt.y, blockAt.z);
  add(objects, cylinder(0.26, 0.07, 0.32), white, plateAt.x, plateAt.y, plateAt.z);

  // the scene graph drawn over those objects
  const graph = group();
  const nameTag = (text: string, at: T.Vector3) => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext("2d")!;
    ctx.font = "600 48px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#1d1d1f";
    ctx.fillText(text, 128, 62);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), depthTest: false })
    );
    sprite.position.copy(at);
    sprite.scale.set(0.64, 0.24, 1);
    graph.add(sprite);
  };
  const rootAt = polar(1.55, 1.35, 1.18);
  for (const [name, at] of [["cup", cupAt], ["block", blockAt], ["plate", plateAt]] as const) {
    const node = at.clone().setY(0.66);
    lineThrough([rootAt, node, at], stroke(blue, 0.35), graph);
    add(graph, new THREE.SphereGeometry(0.035, 16, 16), solid(blue), node.x, node.y, node.z);
    nameTag(name, node.clone().add(new THREE.Vector3(0, 0.17, 0)));
    // depth points over the object
    const points = Array.from({ length: 90 }, (_, i) => {
      const a = i * 2.39996;
      const r = 0.34 * Math.sqrt(i / 90);
      return new THREE.Vector3(at.x + Math.cos(a) * r, 0.02, at.z + Math.sin(a) * r);
    });
    graph.add(
      new THREE.Points(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.PointsMaterial({ color: blue, size: 0.022, transparent: true, opacity: 0.35 })
      )
    );
  }
  add(graph, new THREE.SphereGeometry(0.045, 16, 16), solid(blue), rootAt.x, rootAt.y, rootAt.z);
  nameTag("table", rootAt.clone().add(new THREE.Vector3(0, 0.18, 0)));

  // sixteen candidate paths to a goal, one of them chosen
  const plan = group();
  const from = polar(1.45, 0.55, 1.45);
  const goal = polar(2.05, 1.4, 0.5);
  let best = new THREE.QuadraticBezierCurve3(from, from, goal);
  for (let i = 0; i < 16; i++) {
    const spread = (i - 7.5) / 7.5;
    const chosen = i === 9;
    const end = chosen ? goal : goal.clone().add(new THREE.Vector3(spread * 0.55, Math.sin(i * 1.7) * 0.28, -spread * 0.6));
    const mid = from
      .clone()
      .lerp(end, 0.5)
      .add(new THREE.Vector3(spread * 0.5, 0.45 + Math.sin(i * 2.4) * 0.45, spread * 0.3));
    const curve = new THREE.QuadraticBezierCurve3(from, mid, end);
    if (chosen) best = curve;
    if (chosen) add(plan, tube(curve), solid(blue));
    else lineThrough(curve.getPoints(48), stroke(0x8e8e93, 0.28), plan);
    if (!chosen) add(plan, new THREE.SphereGeometry(0.015, 10, 10), solid(0x8e8e93), end.x, end.y, end.z);
  }
  add(plan, new THREE.TorusGeometry(0.11, 0.014, 12, 48), solid(blue), goal.x, goal.y, goal.z);

  // an obstacle with a margin that grows when the robot is less sure
  const clear = group();
  const obstacleAt = polar(1.75, 1.3, 0.55);
  add(clear, new THREE.SphereGeometry(0.17, 32, 32), dark, obstacleAt.x, obstacleAt.y, obstacleAt.z);
  const margin = add(clear, new THREE.SphereGeometry(1, 40, 28), solid(blue, 0.08), obstacleAt.x, obstacleAt.y, obstacleAt.z);
  const start = polar(1.7, 0.45, 0.6);
  const finish = polar(1.75, 2.15, 0.6);
  const detour = new THREE.QuadraticBezierCurve3(start, obstacleAt.clone(), finish);
  const detourPath = add(clear, tube(detour), solid(blue));

  // a knock, and the estimate that widens to absorb it
  const knock = group();
  const hold = polar(1.75, 1.3, 1.25);
  const ball = add(knock, new THREE.SphereGeometry(0.11, 24, 24), dark);
  const doubt = add(knock, new THREE.SphereGeometry(1, 40, 28), solid(blue, 0.09));

  scene.add(contactShadow(THREE, 3.6));

  // camera per chapter: [azimuth, height, distance, lookAtY]
  const views: [number, number, number, number][] = [
    [0.15, 2.5, 7.3, 1.35],
    [0.05, 3.9, 7.4, 0.85],
    [-0.05, 3.5, 7.4, 1.05],
    [0.1, 3.0, 7.3, 1.0],
    [0.2, 2.7, 7.0, 1.15]
  ];
  const cam = { az: views[0][0], h: views[0][1], d: views[0][2], y: views[0][3], zoom: 1, shiftY: 0 };
  const pose = { yaw: 1.25, reach: 1.75, height: 1.55 };
  const fade = { objects: fader(objects), graph: fader(graph), plan: fader(plan), clear: fader(clear), knock: fader(knock) };

  /** The pose that puts the gripper tip on a world point. */
  const toPose = (tip: T.Vector3) => ({
    yaw: Math.atan2(tip.x, tip.z),
    reach: Math.hypot(tip.x, tip.z) - 0.38,
    height: tip.y + 0.38
  });
  /** 0 to 1 and back again, resting briefly at both ends. */
  const sway = (t: number, period: number) => (1 - Math.cos((t / period) * Math.PI * 2)) / 2;

  const toPoint = (p: { yaw: number; reach: number; height: number }) =>
    polar(p.reach + 0.38, p.yaw, p.height - 0.38);

  return ({ chapter: current, time, since, ease, still, width, height: frameHeight }: Frame) => {
    let target = {
      yaw: 1.25 + Math.sin(time * 0.22) * 0.3,
      reach: 1.75 + Math.sin(time * 0.31) * 0.14,
      height: 1.55 + Math.sin(time * 0.43) * 0.2
    };
    if (current === 1) target = toPose(polar(1.5, 1.35 + Math.sin(time * 0.3) * 0.4, 1.55));
    if (current === 2) {
      // follow the chosen path, then come back along it
      target = toPose(best.getPoint(still ? 0.6 : THREE.MathUtils.smootherstep(sway(since, 9), 0, 1)));
    }
    if (current === 3) {
      const radius = 0.46 + Math.sin(time * 0.6) * 0.06;
      margin.scale.setScalar(radius);
      detour.v1.set(obstacleAt.x, obstacleAt.y + radius * 2.3, obstacleAt.z);
      detourPath.geometry.dispose();
      detourPath.geometry = tube(detour);
      target = toPose(detour.getPoint(still ? 0.5 : sway(since, 10)));
    }
    if (current === 4) {
      const t = still ? 1.6 : since % 6;
      const hit = t - 1.4;
      const push = hit > 0 ? Math.exp(-1.8 * hit) * Math.sin(5 * hit) : 0;
      target = toPose(hold.clone().add(new THREE.Vector3(-0.2, 0.08, -0.24).multiplyScalar(push)));
      // the ball drifts in, touches, and drops away
      const contact = hold.clone().add(new THREE.Vector3(0.16, 0, 0.22));
      if (hit < 0) ball.position.copy(contact).add(new THREE.Vector3(0.45, -0.06, 0.85).multiplyScalar(-hit));
      else ball.position.copy(contact).add(new THREE.Vector3(0.22 * hit, -0.9 * hit * hit, 0.4 * hit));
      ball.visible = ball.position.y > 0.1 && t > 0.2;
      doubt.position.copy(toPoint(pose));
      doubt.scale.setScalar(0.16 + (hit > 0 ? 0.26 * (1 - Math.exp(-6 * hit)) * Math.exp(-0.9 * hit) : 0));
    }

    // the knock is followed a little more closely than everything else
    const track = current === 4 && since > 1.4 ? Math.min(1, ease * 3) : ease;
    pose.yaw += (target.yaw - pose.yaw) * track;
    pose.reach += (target.reach - pose.reach) * track;
    pose.height += (target.height - pose.height) * track;

    // two-link inverse kinematics, elbow up
    const h = pose.height - SHOULDER_Y;
    const d = THREE.MathUtils.clamp(Math.hypot(pose.reach, h), Math.abs(L1 - L2) + 0.1, L1 + L2 - 0.05);
    const toTarget = Math.atan2(pose.reach, h);
    const beta = Math.acos(THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
    const gamma = Math.acos(THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    yaw.rotation.y = pose.yaw;
    shoulder.rotation.x = toTarget - beta;
    elbow.rotation.x = Math.PI - gamma;
    wrist.rotation.x = 2.35 - shoulder.rotation.x - elbow.rotation.x;
    fingers[0].position.x = -0.155;
    fingers[1].position.x = 0.155;

    fade.objects(current === 1 || current === 2, ease);
    fade.graph(current === 1, ease);
    fade.plan(current === 2, ease);
    fade.clear(current === 3, ease);
    fade.knock(current === 4, ease);
    lens.emissiveIntensity = current === 1 ? 1.2 : 0.4;

    const [az, camHeight, distance, lookY] = views[current];
    // pull the camera back so the arm stays in frame: beside the words, or above them on phones
    const beside = besideText(width, camera.aspect, current === 0 ? 2.3 : 1.95, distance);
    const phone = Math.max(1, 1.05 / camera.aspect);
    cam.zoom += ((beside ? beside.zoom : phone) - cam.zoom) * ease;
    const narrow = cam.zoom;
    cam.az += (az - cam.az) * ease;
    cam.h += (camHeight - cam.h) * ease;
    cam.d += (distance - cam.d) * ease;
    cam.y += (lookY - cam.y) * ease;
    camera.position.set(Math.sin(cam.az) * cam.d * narrow, cam.h, Math.cos(cam.az) * cam.d * narrow);
    camera.lookAt(!beside && phone > 1 ? 0.6 : 0.35, cam.y, 0);

    // on phones the introduction is tall, so the arm sits higher above it (tablets have the room)
    cam.shiftY += ((!beside && current === 0 && width < 600 ? 0.22 : 0) - cam.shiftY) * ease;
    camera.setViewOffset(width, frameHeight, beside ? beside.shiftX * width : 0, cam.shiftY * frameHeight, width, frameHeight);
  };
}

export default function RobotStage({ chapter, paused = false, label }: Props) {
  const { hostRef, failed } = useStage(buildArm, chapter, paused);

  return (
    <div ref={hostRef} className="stage" role="img" aria-label={label}>
      {failed && <p className="stage__fallback">3D view needs WebGL, which this browser has turned off.</p>}
    </div>
  );
}
