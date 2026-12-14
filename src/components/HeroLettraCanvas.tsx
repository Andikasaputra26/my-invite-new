"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  createCurvedLeafGeometry,
  createLeafTexture,
  type LeafFontStyle,
  type LeafPaletteVariant,
} from "@/lib/leaf3d";

export type LettraEffectMode = "ripple" | "wipe" | "kinetic";
export type LettraFontStyle = LeafFontStyle;

interface HeroLettraCanvasProps {
  coupleText: string;
  effectMode: LettraEffectMode;
  fontStyle: LettraFontStyle;
}

interface OrbitLeafData {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  rotSpeedX: number;
  rotSpeedY: number;
  phase: number;
}

export default function HeroLettraCanvas({
  coupleText,
  effectMode,
  fontStyle,
}: HeroLettraCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const effectRef = useRef<LettraEffectMode>(effectMode);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    dragX: 0,
    dragY: 0,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
  });
  const scrollDepthRef = useRef({ progress: 0 });
  const leafMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const leafTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const flipProgressRef = useRef(0);

  useEffect(() => {
    effectRef.current = effectMode;
    if (effectMode === "wipe") {
      flipProgressRef.current = 0;
    }
  }, [effectMode]);

  useEffect(() => {
    let active = true;
    const applyTexture = () => {
      if (!active || !leafMaterialRef.current) return;
      const nextTex = createLeafTexture({
        variant: "autumn",
        size: 1024,
        coupleText,
        fontStyle,
        subtitleText: "UNDANGAN DIGITAL 3D",
      });
      const prevTex = leafTextureRef.current;
      leafMaterialRef.current.map = nextTex;
      leafMaterialRef.current.needsUpdate = true;
      leafTextureRef.current = nextTex;
      if (prevTex) prevTex.dispose();
    };

    applyTexture();
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(applyTexture);
    }
    return () => {
      active = false;
    };
  }, [coupleText, fontStyle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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

    const scene = new THREE.Scene();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfff4e6, 1.65);
    const sunLight = new THREE.DirectionalLight(0xfff3d6, 1.85);
    sunLight.position.set(4, 5, 6);
    const skyFill = new THREE.PointLight(0x76abae, 1.8, 18);
    skyFill.position.set(-4, -2, 3);
    const rimLight = new THREE.PointLight(0xff5722, 1.4, 14);
    rimLight.position.set(3, -3, 2);
    scene.add(ambientLight, sunLight, skyFill, rimLight);

    const heroLeafGeo = createCurvedLeafGeometry(4.0, 4.15, 14, 16, 0.42);
    const basePositions = new Float32Array(heroLeafGeo.attributes.position.array);
    const heroTex = createLeafTexture({
      variant: "autumn",
      size: 1024,
      coupleText,
      fontStyle,
      subtitleText: "UNDANGAN DIGITAL 3D",
    });
    leafTextureRef.current = heroTex;

    const heroMat = new THREE.MeshStandardMaterial({
      map: heroTex,
      transparent: true,
      alphaTest: 0.06,
      roughness: 0.48,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    leafMaterialRef.current = heroMat;

    const heroLeaf = new THREE.Mesh(heroLeafGeo, heroMat);
    scene.add(heroLeaf);

    const miniGeo = createCurvedLeafGeometry(0.95, 1.0, 10, 10, 0.16);
    const variants: LeafPaletteVariant[] = ["autumn", "crimson", "gold", "teal"];
    const miniTextures = variants.map((variant) =>
      createLeafTexture({ variant, size: 256 })
    );
    const miniMats = miniTextures.map(
      (tex) =>
        new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.06,
          roughness: 0.52,
          side: THREE.DoubleSide,
        })
    );

    const orbitLeaves: OrbitLeafData[] = [];
    const presets = [
      { x: -2.9, y: 2.1, z: -2.4, s: 0.72 },
      { x: 2.8, y: 2.3, z: -4.2, s: 0.65 },
      { x: -3.6, y: -1.6, z: -3.5, s: 0.6 },
      { x: 3.1, y: -1.8, z: -1.8, s: 0.75 },
      { x: -1.5, y: 2.8, z: -7.5, s: 0.55 },
      { x: 2.1, y: 1.4, z: -9.5, s: 0.5 },
      { x: -4.4, y: 0.5, z: -8.0, s: 0.58 },
      { x: 4.1, y: -0.2, z: -11.0, s: 0.48 },
      { x: 0.6, y: -2.8, z: -5.5, s: 0.52 },
      { x: -2.2, y: -2.9, z: -12.5, s: 0.45 },
      { x: 3.4, y: 3.2, z: -14.0, s: 0.42 },
      { x: -0.8, y: 3.4, z: -16.0, s: 0.38 },
    ];

    presets.forEach((p, idx) => {
      const mat = miniMats[idx % miniMats.length];
      const mesh = new THREE.Mesh(miniGeo, mat);
      mesh.position.set(p.x, p.y, p.z);
      mesh.scale.setScalar(p.s);
      mesh.rotation.set(idx * 0.6, idx * 0.9, idx * 0.4);
      scene.add(mesh);

      orbitLeaves.push({
        mesh,
        baseX: p.x,
        baseY: p.y,
        baseZ: p.z,
        speed: 0.6 + (idx % 4) * 0.2,
        rotSpeedX: (idx % 2 === 0 ? 1 : -1) * (0.35 + (idx % 3) * 0.15),
        rotSpeedY: (idx % 2 === 0 ? -1 : 1) * (0.45 + (idx % 4) * 0.12),
        phase: idx * 0.85,
      });
    });

    const st = ScrollTrigger.create({
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollDepthRef.current.progress = self.progress;
      },
    });

    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current.isDragging = true;
      pointerRef.current.lastClientX = e.clientX;
      pointerRef.current.lastClientY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        pointerRef.current.targetX = THREE.MathUtils.clamp(nx, -1, 1);
        pointerRef.current.targetY = THREE.MathUtils.clamp(ny, -1, 1);
      }

      if (pointerRef.current.isDragging) {
        const dx = e.clientX - pointerRef.current.lastClientX;
        const dy = e.clientY - pointerRef.current.lastClientY;
        pointerRef.current.dragX += dx * 0.008;
        pointerRef.current.dragY = THREE.MathUtils.clamp(
          pointerRef.current.dragY + dy * 0.006,
          -0.9,
          0.9
        );
        pointerRef.current.lastClientX = e.clientX;
        pointerRef.current.lastClientY = e.clientY;
      }
    };

    const onPointerUp = () => {
      pointerRef.current.isDragging = false;
    };

    const onPointerLeave = () => {
      pointerRef.current.isDragging = false;
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer || !entries.length) return;
      const { width: nextW, height: nextH } = entries[0].contentRect;
      if (nextW <= 0 || nextH <= 0) return;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const t = (performance.now() - startTime) * 0.001;
      const mode = effectRef.current;
      const scrollP = scrollDepthRef.current.progress;

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.07;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.07;
      if (!pointerRef.current.isDragging) {
        pointerRef.current.dragX *= 0.96;
        pointerRef.current.dragY *= 0.96;
      }

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      heroLeaf.position.z = -scrollP * 8.5;
      heroLeaf.position.y =
        scrollP * 1.4 + (reducedMotion ? 0 : Math.sin(t * 1.15) * 0.12);
      heroLeaf.position.x = -scrollP * 0.9;

      if (!reducedMotion) {
        const tiltMult = mode === "kinetic" ? 1.55 : 1.0;
        let extraFlip = 0;

        if (mode === "wipe") {
          flipProgressRef.current = Math.min(1, flipProgressRef.current + 0.025);
          const ease = 1 - Math.pow(1 - flipProgressRef.current, 3);
          extraFlip = (1 - ease) * Math.PI * 2;
        }

        heroLeaf.rotation.y =
          px * 0.42 * tiltMult +
          pointerRef.current.dragX +
          Math.sin(t * 0.75) * 0.14 +
          extraFlip +
          scrollP * 0.75;
        heroLeaf.rotation.x =
          -py * 0.3 * tiltMult +
          pointerRef.current.dragY +
          Math.cos(t * 0.65) * 0.08 -
          scrollP * 0.4;
        heroLeaf.rotation.z =
          Math.sin(t * 0.5) * 0.08 + px * 0.12 - scrollP * 0.35;

        const posAttr = heroLeafGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const waveAmp = mode === "ripple" ? 0.095 : mode === "kinetic" ? 0.065 : 0.035;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          arr[i + 2] =
            basePositions[i + 2] +
            Math.sin(bx * 1.4 + t * 2.1) * waveAmp +
            Math.cos(by * 1.2 + t * 1.7) * (waveAmp * 0.65);
        }
        posAttr.needsUpdate = true;

        orbitLeaves.forEach((leaf) => {
          leaf.mesh.position.y =
            leaf.baseY + Math.sin(t * leaf.speed + leaf.phase) * 0.28 + scrollP * 2.5;
          leaf.mesh.position.x =
            leaf.baseX + Math.cos(t * leaf.speed * 0.7 + leaf.phase) * 0.22;
          leaf.mesh.position.z = leaf.baseZ - scrollP * 6.0;
          leaf.mesh.rotation.x += leaf.rotSpeedX * 0.012;
          leaf.mesh.rotation.y += leaf.rotSpeedY * 0.012;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      if (renderer) {
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }

      heroLeafGeo.dispose();
      heroMat.dispose();
      leafTextureRef.current?.dispose();
      leafMaterialRef.current = null;
      leafTextureRef.current = null;

      miniGeo.dispose();
      miniMats.forEach((m) => m.dispose());
      miniTextures.forEach((t) => t.dispose());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[360px] w-full touch-pan-y cursor-grab active:cursor-grabbing sm:h-[430px] lg:h-[470px]"
      aria-label="Daun 3D Interaktif dengan Tipografi Undangan Digital"
    />
  );
}
