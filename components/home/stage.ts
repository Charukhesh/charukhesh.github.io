"use client";

import { useEffect, useRef, useState } from "react";
import type * as T from "three";

export interface Kit {
  THREE: typeof T;
  RoundedBox: typeof import("three/examples/jsm/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry;
  scene: T.Scene;
  camera: T.PerspectiveCamera;
}

export interface Frame {
  chapter: number;
  /** seconds of motion so far, and since this chapter began */
  time: number;
  since: number;
  delta: number;
  /** how far to move towards a target on this frame, 0 to 1 */
  ease: number;
  /** true when a single picture is drawn (paused or reduced motion) */
  still: boolean;
  width: number;
  height: number;
}

/**
 * The renderer, light, loop and cleanup shared by the arm and the drone, so both
 * look the same and both stop drawing when off screen.
 */
export function useStage(build: (kit: Kit) => (frame: Frame) => void, chapter: number, paused: boolean) {
  const hostRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef(chapter);
  const pausedRef = useRef(paused);
  const redrawRef = useRef<() => void>(() => {});
  const buildRef = useRef(build);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    chapterRef.current = chapter;
    pausedRef.current = paused;
    redrawRef.current();
  }, [chapter, paused]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;

      let renderer: T.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setFailed(true);
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(4, 6, 3);
      const rim = new THREE.DirectionalLight(0xbcd4ff, 1.2);
      rim.position.set(-5, 3, -4);
      scene.add(key, rim);

      const draw = buildRef.current({ THREE, RoundedBox: RoundedBoxGeometry, scene, camera });

      let width = 1;
      let height = 1;
      let time = 0;
      let since = 0;
      let shown = chapterRef.current;
      let visible = true;
      let raf = 0;
      let last = performance.now();

      const render = (delta: number, still: boolean) => {
        if (chapterRef.current !== shown) {
          shown = chapterRef.current;
          since = 0;
        }
        // with no time passed (first picture, resize) go straight to where things belong
        const ease = still || delta === 0 ? 1 : 1 - Math.exp(-delta * 2.4);
        draw({ chapter: shown, time, since, delta, ease, still, width, height });
        renderer.render(scene, camera);
      };

      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        const delta = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible || pausedRef.current) return;
        time += delta;
        since += delta;
        render(delta, false);
      };

      const resize = () => {
        const rect = host.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        width = rect.width;
        height = rect.height;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        render(0, reduced || pausedRef.current);
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      const visibility = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      visibility.observe(host);

      redrawRef.current = () => {
        if (reduced || pausedRef.current) render(0, true);
      };
      resize();
      if (!reduced) raf = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        visibility.disconnect();
        scene.traverse((object) => {
          const mesh = object as T.Mesh;
          mesh.geometry?.dispose();
          if (mesh.material)
            ([] as T.Material[]).concat(mesh.material).forEach((m) => {
              (m as T.SpriteMaterial).map?.dispose();
              m.dispose();
            });
        });
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return { hostRef, failed };
}

/**
 * Fades a group of things in and out instead of switching them on and off.
 * Call it once the group is filled. The group gets its own copy of each material,
 * so fading it never fades anything else drawn with the same one.
 */
export function fader(group: T.Object3D) {
  const copies = new Map<T.Material, T.Material>();
  const materials: { material: T.Material; base: number }[] = [];
  group.traverse((object) => {
    const mesh = object as T.Mesh;
    if (!mesh.material) return;
    const shared = mesh.material as T.Material;
    let material = copies.get(shared);
    if (!material) {
      material = shared.clone();
      material.transparent = true;
      copies.set(shared, material);
      materials.push({ material, base: material.opacity });
    }
    mesh.material = material;
  });
  let alpha = 0;
  group.visible = false;
  return (wanted: boolean, ease: number) => {
    // things leave a little faster than the camera moves, so chapters never overlap for long
    alpha += ((wanted ? 1 : 0) - alpha) * Math.min(1, ease * 2.5);
    group.visible = alpha > 0.01;
    materials.forEach(({ material, base }) => (material.opacity = base * alpha));
    return alpha;
  };
}

/** A round, soft contact shadow lying on the floor. */
export function contactShadow(THREE: typeof T, size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(128, 128, 20, 128, 128, 128);
  gradient.addColorStop(0, "rgba(0,0,0,0.34)");
  gradient.addColorStop(0.55, "rgba(0,0,0,0.09)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.002;
  return mesh;
}

// the same two queries as the style sheets: words under the picture, unless a phone is held sideways
const STACKED = "(max-width: 52rem)";
const SIDEWAYS = "(max-width: 60rem) and (max-height: 32rem) and (orientation: landscape)";

/**
 * When the words take the left of the picture, this says how far to move the picture
 * across, and how far to pull the camera back, so the scene stays clear of them.
 * `reach` is half the width of the scene, in world units. Null when the words sit below.
 */
export function besideText(width: number, aspect: number, reach: number, distance: number) {
  const sideways = window.matchMedia(SIDEWAYS).matches;
  if (!sideways && window.matchMedia(STACKED).matches) return null;
  // matches .wrap and .step__text in the style sheets
  const wrap = Math.min(1080, width - 48);
  const textEdge = (width - wrap) / 2 + Math.min(360, sideways ? wrap * 0.48 : wrap) + 24;
  const free = (width - textEdge) / width;
  const halfView = Math.tan((15 * Math.PI) / 180) * distance * aspect;
  return { shiftX: -textEdge / 2 / width, zoom: Math.max(1, reach / (halfView * free)) };
}
