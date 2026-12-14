"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  createCurvedLeafGeometry,
  createLeafTexture,
  type LeafPaletteVariant,
} from "@/lib/leaf3d";

interface Leaf3DActor {
  mesh: THREE.Mesh;
  side: -1 | 1;
  laneX: number;
  startZ: number;
  endZ: number;
  cycles: number;
  phase: number;
  scaleBase: number;
  swayAmp: number;
  swayFreq: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  ySpread: number;
}

const PALETTE_ORDER: LeafPaletteVariant[] = [
  "autumn",
  "autumn",
  "crimson",
  "gold",
  "autumn",
  "teal",
];

function buildLeafActors(
  geo: THREE.BufferGeometry,
  mats: THREE.MeshStandardMaterial[],
  scene: THREE.Scene
): Leaf3DActor[] {
  const actors: Leaf3DActor[] = [];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const mat = mats[i % mats.length];
    const mesh = new THREE.Mesh(geo, mat);
    const isFar = i >= 16;
    const side: -1 | 1 = i % 2 === 0 ? -1 : 1;

    const h1 = ((i * 73 + 19) % 100) / 100;
    const h2 = ((i * 41 + 7) % 100) / 100;
    const h3 = ((i * 97 + 31) % 100) / 100;

    const laneX = isFar
      ? (h1 * 2 - 1) * 14
      : side * (3.6 + h1 * 5.8);

    const startZ = isFar ? -10 - h2 * 12 : 3.2 - h2 * 4.5;
    const endZ = isFar ? -26 - h3 * 10 : -22 - h3 * 8;
    const scaleBase = isFar ? 0.55 + h1 * 0.45 : 0.95 + h2 * 0.65;

    mesh.scale.setScalar(scaleBase);
    scene.add(mesh);

    actors.push({
      mesh,
      side,
      laneX,
      startZ,
      endZ,
      cycles: isFar ? 1.4 + h3 * 1.4 : 2.2 + h3 * 2.0,
      phase: i / count,
      scaleBase,
      swayAmp: 0.9 + h2 * 1.6,
      swayFreq: 1.4 + h1 * 1.6,
      rotSpeedX: (i % 2 === 0 ? 1 : -1) * (1.8 + h1 * 2.4),
      rotSpeedY: (i % 3 === 0 ? -1 : 1) * (2.2 + h2 * 2.6),
      rotSpeedZ: (i % 2 === 0 ? -1 : 1) * (1.4 + h3 * 2.0),
      ySpread: 6.2 + h1 * 4.5,
    });
  }

  return actors;
}

export default function ScrollLeavesOverlay() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = Math.max(window.innerWidth, 320);
    const height = Math.max(window.innerHeight, 320);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfff5e8, 1.7);
    const sun = new THREE.DirectionalLight(0xffe9c7, 1.6);
    sun.position.set(5, 8, 8);
    const skyFill = new THREE.DirectionalLight(0x76abae, 0.85);
    skyFill.position.set(-6, -4, 4);
    scene.add(ambient, sun, skyFill);

    const leafGeo = createCurvedLeafGeometry(1.35, 1.42, 12, 14, 0.24);
    const uniqueVariants: LeafPaletteVariant[] = ["autumn", "crimson", "gold", "teal"];
    const texMap = new Map<LeafPaletteVariant, THREE.CanvasTexture>();
    const matMap = new Map<LeafPaletteVariant, THREE.MeshStandardMaterial>();

    uniqueVariants.forEach((v) => {
      const tex = createLeafTexture({ variant: v, size: 512 });
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.06,
        roughness: 0.48,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });
      texMap.set(v, tex);
      matMap.set(v, mat);
    });

    const orderedMats = PALETTE_ORDER.map(
      (v) => matMap.get(v) as THREE.MeshStandardMaterial
    );
    const actors = buildLeafActors(leafGeo, orderedMats, scene);

    const scrollState = { target: 0, current: 0 };
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let isLoopActive = false;

    const renderFrame = (p: number) => {
      if (!renderer) return;

      camera.position.x = pointer.x * 0.65;
      camera.position.y = pointer.y * 0.4;
      camera.lookAt(0, 0, -6);

      actors.forEach((actor, idx) => {
        const loopT = (p * actor.cycles + actor.phase) % 1;

        const z = THREE.MathUtils.lerp(actor.startZ, actor.endZ, loopT);
        const edgeFade = Math.min(1, Math.sin(loopT * Math.PI) * 2.5);
        const y = (0.55 - loopT * 1.15) * actor.ySpread;
        const sway =
          Math.sin(p * Math.PI * 2 * actor.swayFreq + actor.phase * 12) *
          actor.swayAmp;
        const x = actor.laneX * (1 + loopT * 0.35) + sway;

        actor.mesh.position.set(x, y, z);
        actor.mesh.scale.setScalar(actor.scaleBase * edgeFade);

        if (reduced) {
          actor.mesh.rotation.set(
            actor.phase * Math.PI,
            p * 1.2 + idx * 0.4,
            actor.phase * 2
          );
        } else {
          actor.mesh.rotation.set(
            p * actor.rotSpeedX + actor.phase * 1.4,
            p * actor.rotSpeedY + actor.phase * 2.1,
            p * actor.rotSpeedZ
          );
        }
      });

      renderer.render(scene, camera);
    };

    const tick = () => {
      const scrollDiff = scrollState.target - scrollState.current;
      const ptrDiffX = pointer.targetX - pointer.x;
      const ptrDiffY = pointer.targetY - pointer.y;

      scrollState.current += scrollDiff * (reduced ? 1 : 0.12);
      pointer.x += ptrDiffX * 0.08;
      pointer.y += ptrDiffY * 0.08;

      renderFrame(scrollState.current);

      const stillMoving =
        Math.abs(scrollDiff) > 0.0004 ||
        Math.abs(ptrDiffX) > 0.001 ||
        Math.abs(ptrDiffY) > 0.001;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        scrollState.current = scrollState.target;
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        renderFrame(scrollState.current);
        isLoopActive = false;
      }
    };

    const scheduleTick = () => {
      if (!isLoopActive) {
        isLoopActive = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.target = self.progress;
        scheduleTick();
      },
    });

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
      scheduleTick();
    };

    const onResize = () => {
      if (!renderer) return;
      const w = Math.max(window.innerWidth, 320);
      const h = Math.max(window.innerHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      ScrollTrigger.refresh();
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Render initial frame once immediately without burning idle RAF cycles
    renderFrame(scrollState.current);

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      if (renderer) {
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }

      leafGeo.dispose();
      matMap.forEach((m) => m.dispose());
      texMap.forEach((t) => t.dispose());
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    />
  );
}
