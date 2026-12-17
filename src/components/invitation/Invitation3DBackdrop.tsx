"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { createCurvedLeafGeometry, createLeafTexture } from "@/lib/leaf3d";
import type { ThemeKey } from "@/lib/types";

interface Invitation3DBackdropProps {
  themeKey: ThemeKey;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

interface FloatingActor {
  mesh: THREE.Mesh;
  laneX: number;
  startZ: number;
  endZ: number;
  phase: number;
  cycles: number;
  scaleBase: number;
  swayAmp: number;
  rotX: number;
  rotY: number;
  rotZ: number;
}

const THEME_ACCENTS: Record<
  ThemeKey,
  { particleHex: number; petalVariant: "teal" | "gold" | "crimson"; ringHex: number }
> = {
  modern: { particleHex: 0x548396, petalVariant: "teal", ringHex: 0xdae3e9 },
  elegant: { particleHex: 0x8c6d5a, petalVariant: "gold", ringHex: 0xc8b29b },
  floral: { particleHex: 0x550b18, petalVariant: "crimson", ringHex: 0xab7222 },
  classic: { particleHex: 0xd5b883, petalVariant: "gold", ringHex: 0xd5b883 },
  garden: { particleHex: 0x3c5548, petalVariant: "teal", ringHex: 0xc8b273 },
};

export default function Invitation3DBackdrop({
  themeKey,
  scrollContainerRef,
}: Invitation3DBackdropProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Skip floating 3D backdrop in curated architectural/toile/wayang templates
    if (
      themeKey === "garden" ||
      themeKey === "elegant" ||
      themeKey === "modern" ||
      themeKey === "floral"
    )
      return;

    gsap.registerPlugin(ScrollTrigger);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const palette = THEME_ACCENTS[themeKey] || THEME_ACCENTS.elegant;
    const scrollerEl = scrollContainerRef?.current || null;
    const width = Math.max(container.clientWidth || window.innerWidth, 320);
    const height = Math.max(container.clientHeight || window.innerHeight, 320);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfffaf2, 1.45);
    const keyLight = new THREE.DirectionalLight(0xf6ede2, 1.15);
    keyLight.position.set(4, 6, 8);
    scene.add(ambient, keyLight);

    const disposables: { dispose: () => void }[] = [];
    const actors: FloatingActor[] = [];

    // Subtle soft ambient particles in 3D Z-depth
    const particleCount = 65;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const h1 = ((i * 73 + 17) % 100) / 100;
      const h2 = ((i * 41 + 29) % 100) / 100;
      const h3 = ((i * 97 + 11) % 100) / 100;
      positions[i * 3] = (h1 - 0.5) * 16;
      positions[i * 3 + 1] = (h2 - 0.5) * 10;
      positions[i * 3 + 2] = -2 - h3 * 16;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: palette.particleHex,
      size: 0.05,
      transparent: true,
      opacity: 0.36,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    // 8 whisper-light curved 3D petals along outer left/right margins (never covering center text)
    const leafGeo = createCurvedLeafGeometry(0.9, 0.95, 8, 10, 0.16);
    const tex = createLeafTexture({ variant: palette.petalVariant, size: 256 });
    const leafMat = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      opacity: 0.34,
      alphaTest: 0.06,
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    disposables.push(leafGeo, tex, leafMat);

    for (let i = 0; i < 8; i++) {
      const mesh = new THREE.Mesh(leafGeo, leafMat);
      const side = i % 2 === 0 ? -1 : 1;
      const h1 = ((i * 53 + 19) % 100) / 100;
      const h2 = ((i * 37 + 7) % 100) / 100;
      const scaleBase = 0.5 + h1 * 0.35;
      mesh.scale.setScalar(scaleBase);
      scene.add(mesh);

      actors.push({
        mesh,
        laneX: side * (4.8 + h1 * 3.8),
        startZ: -1.5 - h2 * 3.5,
        endZ: -18 - h1 * 6,
        phase: i / 8,
        cycles: 1.4 + h2 * 0.8,
        scaleBase,
        swayAmp: 0.55 + h1 * 0.65,
        rotX: 1.1 + h1 * 1.1,
        rotY: -1.2 - h2 * 1.1,
        rotZ: 0.8,
      });
    }

    // Subtle thin orbital accent ring in deep distance
    const ringGeo = new THREE.TorusGeometry(2.6, 0.014, 14, 84);
    const ringMat = new THREE.MeshBasicMaterial({
      color: palette.ringHex,
      transparent: true,
      opacity: 0.14,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0, -9);
    ringMesh.rotation.set(0.4, 0.25, 0);
    scene.add(ringMesh);
    disposables.push(ringGeo, ringMat);

    const scrollState = { current: 0, target: 0 };
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const st = ScrollTrigger.create({
      trigger: scrollerEl
        ? (scrollerEl.firstElementChild as Element) || scrollerEl
        : document.documentElement,
      scroller: scrollerEl || undefined,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.target = self.progress;
      },
    });

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer || !entries.length) return;
      const { width: w, height: h } = entries[0].contentRect;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      if (!renderer) return;
      rafId = requestAnimationFrame(animate);

      const t = (performance.now() - startTime) * 0.001;
      scrollState.current += (scrollState.target - scrollState.current) * 0.08;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      camera.position.x = pointer.x * 0.35;
      camera.position.y = pointer.y * 0.25;
      camera.lookAt(0, 0, -6);

      const p = scrollState.current;

      actors.forEach((actor, idx) => {
        const loopT = (p * actor.cycles + actor.phase) % 1;
        const edgeFade = Math.min(1, Math.sin(loopT * Math.PI) * 2.5);
        const z = THREE.MathUtils.lerp(actor.startZ, actor.endZ, loopT);
        const y = (0.55 - loopT * 1.15) * 6 + (reduced ? 0 : Math.sin(t * 0.4 + idx) * 0.14);
        const x = actor.laneX + Math.sin(p * Math.PI * 2.5 + idx) * actor.swayAmp;

        actor.mesh.position.set(x, y, z);
        actor.mesh.scale.setScalar(actor.scaleBase * edgeFade);
        if (!reduced) {
          actor.mesh.rotation.set(p * actor.rotX + t * 0.15, p * actor.rotY + t * 0.2, p * actor.rotZ);
        }
      });

      if (!reduced) {
        particles.rotation.y = p * 0.45 + t * 0.025;
        ringMesh.rotation.y = p * Math.PI * 1.5 + t * 0.12;
        ringMesh.rotation.x = 0.4 + Math.sin(t * 0.3) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);

      if (renderer) {
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
      disposables.forEach((d) => d.dispose());
    };
  }, [themeKey, scrollContainerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    />
  );
}
