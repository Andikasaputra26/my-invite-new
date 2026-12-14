"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Clock,
  DataTexture,
  DoubleSide,
  MathUtils,
  Mesh,
  MeshBasicNodeMaterial,
  PerspectiveCamera,
  RGBAFormat,
  Scene,
  UnsignedByteType,
  WebGPURenderer,
} from "three/webgpu";
import { layout } from "lettra";
import {
  composeEffects,
  configureFontTexture,
  createText,
  scramble,
  wipe,
  type ComposedEffect,
  type ScrambleEffect,
  type TextHandle,
  type WipeEffect,
} from "lettra/three";
import { Layers, Move3d, Shuffle } from "lucide-react";
import { getBakedLettraFont } from "@/lib/lettraSdfFont";
import { createCurvedLeafGeometry, createLeafTexture } from "@/lib/leaf3d";

interface LettraTemplateStageProps {
  groomName: string;
  brideName: string;
  dateLabel: string;
  guestName?: string;
}

function buildWebGlTypeTexture(
  groomName: string,
  brideName: string,
  dateLabel: string,
  scrambleAmt: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const scrambleStr = (input: string) => {
    if (scrambleAmt <= 0.04) return input;
    const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return input
      .split("")
      .map((ch, idx) =>
        ch === " " || ch === "&" || (idx * 17) % 10 > scrambleAmt * 10
          ? ch
          : pool[(idx + Math.floor(scrambleAmt * 29)) % pool.length]
      )
      .join("");
  };

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const title = scrambleStr(`${groomName || "Rizky"} & ${brideName || "Anisa"}`);
    const sub = scrambleStr(dateLabel || "Undangan Pernikahan");

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;

    ctx.fillStyle = "#F3EFEA";
    ctx.font = '600 84px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 20, 900);

    ctx.fillStyle = "#C8B6A2";
    ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(sub, canvas.width / 2, canvas.height / 2 + 74, 840);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export default function LettraTemplateStage({
  groomName,
  brideName,
  dateLabel,
  guestName,
}: LettraTemplateStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"wipe" | "scramble" | "orbit">("wipe");
  const [hardFallback, setHardFallback] = useState(false);

  const wipeRef = useRef<{ value: number } | null>(null);
  const subWipeRef = useRef<{ value: number } | null>(null);
  const scrambleRef = useRef<{ value: number } | null>(null);
  const animStateRef = useRef({
    wipeTarget: 1,
    wipeCurrent: 0,
    scrambleCurrent: 0,
    orbitBoost: 1,
  });

  const triggerWipe = useCallback(() => {
    setMode("wipe");
    animStateRef.current.wipeCurrent = 0;
    animStateRef.current.wipeTarget = 1;
    animStateRef.current.scrambleCurrent = 0;
    animStateRef.current.orbitBoost = 1;
  }, []);

  const triggerScramble = useCallback(() => {
    setMode("scramble");
    animStateRef.current.wipeCurrent = 1;
    animStateRef.current.wipeTarget = 1;
    animStateRef.current.scrambleCurrent = 1;
    animStateRef.current.orbitBoost = 1;
  }, []);

  const triggerOrbit = useCallback(() => {
    setMode("orbit");
    animStateRef.current.orbitBoost = 1.9;
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let gpuRenderer: WebGPURenderer | null = null;
    let glRenderer: THREE.WebGLRenderer | null = null;

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      dragX: 0,
      dragging: false,
      lastX: 0,
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width && rect.height) {
        pointer.targetX = MathUtils.clamp(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -1,
          1
        );
        pointer.targetY = MathUtils.clamp(
          -(((e.clientY - rect.top) / rect.height) * 2 - 1),
          -1,
          1
        );
      }
      if (pointer.dragging) {
        pointer.dragX += (e.clientX - pointer.lastX) * 0.008;
        pointer.lastX = e.clientX;
      }
    };
    const onPointerUp = () => {
      pointer.dragging = false;
    };
    const onPointerLeave = () => {
      pointer.dragging = false;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    let titleHandle: TextHandle<ComposedEffect<[WipeEffect, ScrambleEffect]>> | null = null;
    let subHandle: TextHandle<WipeEffect> | null = null;
    let atlasTex: DataTexture | null = null;
    const cleanupItems: { dispose: () => void }[] = [];
    let resizeObserver: ResizeObserver | null = null;

    const startWebGl3DFallback = (width: number, height: number) => {
      try {
        glRenderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        if (!disposed) setHardFallback(true);
        return;
      }

      glRenderer.setSize(width, height);
      glRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      glRenderer.domElement.style.width = "100%";
      glRenderer.domElement.style.height = "100%";
      glRenderer.domElement.style.display = "block";
      container.innerHTML = "";
      container.appendChild(glRenderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 5.4);

      const ambient = new THREE.AmbientLight(0xf6ede2, 1.55);
      const sun = new THREE.DirectionalLight(0xe6d5c1, 1.2);
      sun.position.set(4, 5, 6);
      scene.add(ambient, sun);

      // Subtle champagne botanical leaf accent in background
      const leafGeo = createCurvedLeafGeometry(2.8, 2.9, 18, 20, 0.28);
      const leafTex = createLeafTexture({ variant: "gold", size: 512 });
      const leafMat = new THREE.MeshStandardMaterial({
        map: leafTex,
        transparent: true,
        opacity: 0.28,
        alphaTest: 0.06,
        roughness: 0.55,
        side: THREE.DoubleSide,
      });
      const leafMesh = new THREE.Mesh(leafGeo, leafMat);
      leafMesh.position.set(0, 0, -1.2);
      scene.add(leafMesh);
      cleanupItems.push(leafGeo, leafTex, leafMat);

      // Thin luxury champagne ring
      const ringGeo = new THREE.TorusGeometry(2.05, 0.014, 16, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc8b6a2,
        transparent: true,
        opacity: 0.28,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.set(0.35, 0.2, 0);
      scene.add(ringMesh);
      cleanupItems.push(ringGeo, ringMat);

      let typeTex = buildWebGlTypeTexture(groomName, brideName, dateLabel, 0);
      const typeGeo = new THREE.PlaneGeometry(4.3, 2.15, 16, 8);
      const typeMat = new THREE.MeshBasicMaterial({
        map: typeTex,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const typeMesh = new THREE.Mesh(typeGeo, typeMat);
      typeMesh.position.set(0, 0.04, 0.35);
      scene.add(typeMesh);
      cleanupItems.push(typeGeo, typeMat, typeTex);

      resizeObserver = new ResizeObserver((entries) => {
        if (!glRenderer || !entries.length) return;
        const { width: w, height: h } = entries[0].contentRect;
        if (w <= 0 || h <= 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        glRenderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      const startTime = performance.now();
      let prevTime = startTime;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let lastScrambleStep = 0;

      const animateGl = () => {
        if (disposed || !glRenderer) return;
        rafId = requestAnimationFrame(animateGl);

        const now = performance.now();
        const dt = Math.min((now - prevTime) * 0.001, 0.05);
        prevTime = now;
        const t = (now - startTime) * 0.001;
        const state = animStateRef.current;

        state.wipeCurrent = Math.min(state.wipeTarget, state.wipeCurrent + dt * 1.0);
        if (state.scrambleCurrent > 0) {
          state.scrambleCurrent = Math.max(0, state.scrambleCurrent - dt * 0.65);
          if (
            Math.abs(state.scrambleCurrent - lastScrambleStep) > 0.06 ||
            state.scrambleCurrent === 0
          ) {
            lastScrambleStep = state.scrambleCurrent;
            const nextTex = buildWebGlTypeTexture(
              groomName,
              brideName,
              dateLabel,
              state.scrambleCurrent
            );
            typeMat.map = nextTex;
            typeMat.needsUpdate = true;
            typeTex.dispose();
            typeTex = nextTex;
          }
        }

        pointer.x += (pointer.targetX - pointer.x) * 0.07;
        pointer.y += (pointer.targetY - pointer.y) * 0.07;
        if (!pointer.dragging) pointer.dragX *= 0.95;

        const boost = state.orbitBoost;
        const rotY =
          pointer.x * 0.28 * boost +
          pointer.dragX +
          (reduced ? 0 : Math.sin(t * 0.55) * 0.08 * boost);
        const rotX =
          -pointer.y * 0.18 * boost +
          (reduced ? 0 : Math.cos(t * 0.5) * 0.05);

        typeMesh.rotation.set(rotX, rotY, 0);
        typeMesh.scale.setScalar(0.92 + 0.08 * state.wipeCurrent);
        typeMat.opacity = state.wipeCurrent;

        leafMesh.rotation.set(rotX * 1.1, rotY * 1.1 + 0.1, Math.sin(t * 0.35) * 0.05);
        ringMesh.rotation.y = rotY * 0.6 + t * 0.12;

        glRenderer.render(scene, camera);
      };

      animateGl();
    };

    const setup = async () => {
      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 320);

      try {
        if (typeof document !== "undefined" && "fonts" in document) {
          await document.fonts.ready;
        }
        if (disposed) return;

        gpuRenderer = new WebGPURenderer({ antialias: true, alpha: true });
        gpuRenderer.setSize(width, height);
        gpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        await gpuRenderer.init();

        if (disposed) {
          gpuRenderer.dispose();
          return;
        }

        gpuRenderer.domElement.style.width = "100%";
        gpuRenderer.domElement.style.height = "100%";
        gpuRenderer.domElement.style.display = "block";
        container.appendChild(gpuRenderer.domElement);

        const scene = new Scene();
        const camera = new PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0, 5.4);

        const baked = getBakedLettraFont('"Cormorant Garamond", Georgia, serif', "600");
        atlasTex = new DataTexture(
          baked.rgba,
          baked.width,
          baked.height,
          RGBAFormat,
          UnsignedByteType
        );
        configureFontTexture(atlasTex);

        // Soft champagne curved botanical leaf silhouette in background
        const leafGeo = createCurvedLeafGeometry(2.8, 2.9, 18, 20, 0.28);
        const leafTex = createLeafTexture({ variant: "gold", size: 512 });
        const leafMat = new MeshBasicNodeMaterial({
          map: leafTex,
          transparent: true,
          opacity: 0.25,
          alphaTest: 0.06,
          side: DoubleSide,
        });
        const leafMesh = new Mesh(leafGeo, leafMat);
        leafMesh.position.set(0, 0, -1.2);
        scene.add(leafMesh);
        cleanupItems.push(leafGeo, leafTex, leafMat);

        const headlineText = `${groomName || "Rizky"}\n& ${brideName || "Anisa"}`;
        const measured = layout(baked.font, headlineText, {
          align: "center",
          maxWidth: 640,
        });
        const titleScale = Math.min(0.0175, 3.3 / Math.max(measured.width, 120));

        const wipeFx = wipe({ band: 0.28 });
        const scrambleFx = scramble({
          font: baked.font,
          chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&",
          rate: 14,
        });
        const composed = composeEffects(wipeFx, scrambleFx);

        titleHandle = createText({
          font: baked.font,
          map: atlasTex,
          text: headlineText,
          layout: { align: "center", maxWidth: 640 },
          geometry: { scale: titleScale },
          material: { fill: "#F3EFEA", effect: composed },
        });
        titleHandle.mesh.position.set(0, 0.26, 0.2);
        scene.add(titleHandle.mesh);

        const subWipeFx = wipe({ band: 0.22 });
        const safeSub = dateLabel || "Undangan Pernikahan";
        const subMeasured = layout(baked.font, safeSub, {
          align: "center",
          maxWidth: 760,
        });
        const subScale = Math.min(0.0062, 3.0 / Math.max(subMeasured.width, 140));

        subHandle = createText({
          font: baked.font,
          map: atlasTex,
          text: safeSub,
          layout: { align: "center", maxWidth: 760, letterSpacing: 1.5 },
          geometry: { scale: subScale },
          material: { fill: "#C8B6A2", effect: subWipeFx },
        });
        subHandle.mesh.position.set(0, -1.0, 0.25);
        scene.add(subHandle.mesh);

        wipeRef.current = wipeFx.uniforms.wipeIn;
        scrambleRef.current = scrambleFx.uniforms.scramble;
        subWipeRef.current = subWipeFx.uniforms.wipeIn;

        wipeFx.uniforms.wipeIn.value = 0;
        subWipeFx.uniforms.wipeIn.value = 0;
        scrambleFx.uniforms.scramble.value = 0;

        await Promise.all([
          titleHandle.warmup(gpuRenderer, camera, scene),
          subHandle.warmup(gpuRenderer, camera, scene),
        ]);

        if (disposed) return;

        resizeObserver = new ResizeObserver((entries) => {
          if (!gpuRenderer || !entries.length) return;
          const { width: w, height: h } = entries[0].contentRect;
          if (w <= 0 || h <= 0) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          gpuRenderer.setSize(w, h);
        });
        resizeObserver.observe(container);

        const clock = new Clock();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) animStateRef.current.wipeCurrent = 1;

        const animateGpu = () => {
          if (disposed || !gpuRenderer) return;
          rafId = requestAnimationFrame(animateGpu);

          const dt = Math.min(clock.getDelta(), 0.05);
          const t = clock.elapsedTime;
          const state = animStateRef.current;

          state.wipeCurrent = Math.min(state.wipeTarget, state.wipeCurrent + dt * 0.85);
          if (state.scrambleCurrent > 0) {
            state.scrambleCurrent = Math.max(0, state.scrambleCurrent - dt * 0.55);
          }

          if (wipeRef.current) wipeRef.current.value = state.wipeCurrent;
          if (subWipeRef.current) {
            subWipeRef.current.value = Math.max(0, (state.wipeCurrent - 0.18) / 0.82);
          }
          if (scrambleRef.current) {
            scrambleRef.current.value = state.scrambleCurrent;
          }

          pointer.x += (pointer.targetX - pointer.x) * 0.07;
          pointer.y += (pointer.targetY - pointer.y) * 0.07;
          if (!pointer.dragging) pointer.dragX *= 0.95;

          const boost = state.orbitBoost;
          const rotY =
            pointer.x * 0.28 * boost +
            pointer.dragX +
            (reduced ? 0 : Math.sin(t * 0.55) * 0.08 * boost);
          const rotX =
            -pointer.y * 0.18 * boost +
            (reduced ? 0 : Math.cos(t * 0.5) * 0.05);

          if (titleHandle) {
            titleHandle.mesh.rotation.y = rotY;
            titleHandle.mesh.rotation.x = rotX;
          }
          if (subHandle) {
            subHandle.mesh.rotation.y = rotY * 0.85;
            subHandle.mesh.rotation.x = rotX * 0.85;
          }

          leafMesh.rotation.y = rotY * 1.1 + 0.1;
          leafMesh.rotation.x = rotX * 1.1;
          leafMesh.rotation.z = reduced ? 0 : Math.sin(t * 0.35) * 0.05;

          gpuRenderer.render(scene, camera);
        };

        animateGpu();
      } catch {
        if (gpuRenderer) {
          gpuRenderer.dispose();
          gpuRenderer = null;
        }
        if (!disposed) {
          startWebGl3DFallback(width, height);
        }
      }
    };

    setup();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver?.disconnect();

      titleHandle?.dispose({ map: false });
      subHandle?.dispose({ map: false });
      atlasTex?.dispose();
      cleanupItems.forEach((item) => item.dispose());

      if (gpuRenderer) {
        if (container.contains(gpuRenderer.domElement)) {
          container.removeChild(gpuRenderer.domElement);
        }
        gpuRenderer.dispose();
      }
      if (glRenderer) {
        if (container.contains(glRenderer.domElement)) {
          container.removeChild(glRenderer.domElement);
        }
        glRenderer.dispose();
      }
    };
  }, [groomName, brideName, dateLabel]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1B1B1E] via-[#17171A] to-[#141416] shadow-2xl">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 text-xs text-[#A7A199]">
        <span className="font-medium tracking-wide text-[#C8B6A2]">
          The Wedding Celebration
        </span>
        <span>{guestName?.trim() ? `Untuk ${guestName}` : "Geser untuk melihat 3D"}</span>
      </div>

      {!hardFallback ? (
        <div
          ref={mountRef}
          className="relative z-10 h-[330px] w-full touch-pan-y cursor-grab active:cursor-grabbing sm:h-[400px]"
          aria-label="Tipografi 3D Undangan Pernikahan"
        />
      ) : (
        <div className="relative z-10 flex h-[330px] flex-col items-center justify-center px-6 text-center sm:h-[400px]">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C8B6A2]">
            The Wedding Celebration
          </p>
          <h2 className="mt-4 font-editorial text-4xl font-semibold text-[#F3EFEA] sm:text-6xl">
            {groomName} &amp; {brideName}
          </h2>
          <p className="mt-3 text-sm text-[#A7A199]">{dateLabel}</p>
        </div>
      )}

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-black/20 px-5 py-3">
        <button
          type="button"
          onClick={triggerWipe}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            mode === "wipe"
              ? "bg-[#C8B6A2] text-[#141416]"
              : "border border-white/10 text-[#C8B6A2] hover:bg-white/5"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Reveal</span>
        </button>
        <button
          type="button"
          onClick={triggerScramble}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            mode === "scramble"
              ? "bg-[#C8B6A2] text-[#141416]"
              : "border border-white/10 text-[#C8B6A2] hover:bg-white/5"
          }`}
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Efek Teks</span>
        </button>
        <button
          type="button"
          onClick={triggerOrbit}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            mode === "orbit"
              ? "bg-[#C8B6A2] text-[#141416]"
              : "border border-white/10 text-[#C8B6A2] hover:bg-white/5"
          }`}
        >
          <Move3d className="h-3.5 w-3.5" />
          <span>Putar 3D</span>
        </button>
      </div>
    </div>
  );
}
