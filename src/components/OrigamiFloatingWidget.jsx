import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, Sparkles, RotateCcw } from 'lucide-react';
import { Tape } from './scrap';

export const OrigamiFloatingWidget = () => {
  const mountRef = useRef(null);
  const [minimized, setMinimized] = useState(false);
  const meshRef = useRef(null);

  useEffect(() => {
    if (minimized) return;
    const mount = mountRef.current;
    if (!mount) return;

    const width = 185;
    const height = 185;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    // 3/4 isometric perspective matching Image 2 & Image 3
    camera.position.set(2.2, 1.4, 2.5);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Warm daylight studio lighting
    const amb = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(amb);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.6);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbadcf5, 0.6);
    fillLight.position.set(-4, -2, -3);
    scene.add(fillLight);

    // -------------------------------------------------------------------------
    // EXACT CLASSIC ORIGAMI CRANE (ORIZURU)
    // Modeled with precision from user reference images (Image 2 & Image 4):
    // - Wings angled UPWARDS and OUTWARDS at ~38° with distinct fold facets
    // - Slender neck rising forward with sharp reverse-folded head and beak
    // - Tall straight needle tail rising backward
    // - Central triangular back saddle and folded leg pleats underneath
    // -------------------------------------------------------------------------
    const v = [];

    const tri = (p1, p2, p3) => {
      v.push(...p1, ...p2, ...p3);
    };

    const quad = (p1, p2, p3, p4) => {
      tri(p1, p2, p3);
      tri(p1, p3, p4);
    };

    // Central Back Pyramid (Saddle Peak)
    const SADDLE_APEX = [0, 0.48, 0];
    const HINGE_L_FRONT = [-0.28, 0.18, 0.22];
    const HINGE_L_MID   = [-0.34, 0.24, 0];
    const HINGE_L_BACK  = [-0.28, 0.18, -0.22];

    const HINGE_R_FRONT = [ 0.28, 0.18, 0.22];
    const HINGE_R_MID   = [ 0.34, 0.24, 0];
    const HINGE_R_BACK  = [ 0.28, 0.18, -0.22];

    const CHEST_NOTCH = [0, 0.12, 0.28];
    const RUMP_NOTCH  = [0, 0.12, -0.28];

    // Saddle Facets
    tri(SADDLE_APEX, HINGE_L_FRONT, HINGE_L_MID);
    tri(SADDLE_APEX, HINGE_L_MID, HINGE_L_BACK);
    tri(SADDLE_APEX, HINGE_L_FRONT, CHEST_NOTCH);
    tri(SADDLE_APEX, RUMP_NOTCH, HINGE_L_BACK);

    tri(SADDLE_APEX, HINGE_R_MID, HINGE_R_FRONT);
    tri(SADDLE_APEX, HINGE_R_BACK, HINGE_R_MID);
    tri(SADDLE_APEX, CHEST_NOTCH, HINGE_R_FRONT);
    tri(SADDLE_APEX, HINGE_R_BACK, RUMP_NOTCH);

    // Left Wing (Angled UPWARDS and OUTWARDS like in reference images)
    const WING_TIP_L = [-2.05, 1.05, -0.15];
    const WING_LEAD_L = [-0.95, 0.72, 0.28];
    const WING_TRAIL_L = [-1.08, 0.76, -0.36];

    tri(HINGE_L_FRONT, WING_LEAD_L, HINGE_L_MID);
    tri(HINGE_L_MID, WING_LEAD_L, WING_TIP_L);
    tri(HINGE_L_MID, WING_TIP_L, WING_TRAIL_L);
    tri(HINGE_L_MID, WING_TRAIL_L, HINGE_L_BACK);

    // Right Wing (Angled UPWARDS and OUTWARDS)
    const WING_TIP_R = [ 2.05, 1.05, -0.15];
    const WING_LEAD_R = [ 0.95, 0.72, 0.28];
    const WING_TRAIL_R = [ 1.08, 0.76, -0.36];

    tri(HINGE_R_MID, WING_LEAD_R, HINGE_R_FRONT);
    tri(HINGE_R_MID, WING_TIP_R, WING_LEAD_R);
    tri(HINGE_R_MID, WING_TRAIL_R, WING_TIP_R);
    tri(HINGE_R_MID, HINGE_R_BACK, WING_TRAIL_R);

    // Underbody Pleated Flaps (Bird Base Legs)
    const KEEL_L = [-0.15, -0.42, 0];
    const KEEL_R = [ 0.15, -0.42, 0];
    const KEEL_FRONT = [ 0, -0.38, 0.16];
    const BASE_BACK  = [ 0, -0.38, -0.16];

    tri(HINGE_L_FRONT, KEEL_L, CHEST_NOTCH);
    tri(HINGE_L_FRONT, HINGE_L_MID, KEEL_L);
    tri(HINGE_L_MID, HINGE_L_BACK, KEEL_L);
    tri(HINGE_L_BACK, RUMP_NOTCH, KEEL_L);

    tri(HINGE_R_FRONT, CHEST_NOTCH, KEEL_R);
    tri(HINGE_R_FRONT, KEEL_R, HINGE_R_MID);
    tri(HINGE_R_MID, KEEL_R, HINGE_R_BACK);
    tri(HINGE_R_BACK, KEEL_R, RUMP_NOTCH);

    tri(KEEL_L, KEEL_R, KEEL_FRONT);
    tri(KEEL_L, BASE_BACK, KEEL_R);

    // Neck (Slender shaft rising forward & upward)
    const NECK_BASE_L = [-0.045, 0.08, 0.28];
    const NECK_BASE_R = [ 0.045, 0.08, 0.28];
    const NECK_BASE_IN = [ 0, 0.02, 0.18];

    const NECK_CREST_L = [-0.035, 1.48, 0.68];
    const NECK_CREST_R = [ 0.035, 1.48, 0.68];
    const NECK_CREST_BACK = [ 0, 1.42, 0.60];

    quad(NECK_BASE_L, NECK_CREST_L, NECK_CREST_BACK, NECK_BASE_IN);
    quad(NECK_BASE_IN, NECK_CREST_BACK, NECK_CREST_R, NECK_BASE_R);
    quad(NECK_BASE_R, NECK_CREST_R, NECK_CREST_L, NECK_BASE_L);

    // Head / Beak (Reverse fold slanting forward and down)
    const HEAD_TOP = [0, 1.56, 0.70];
    const BEAK_TIP = [0, 1.15, 1.05];
    const HEAD_THROAT = [0, 1.28, 0.82];

    tri(NECK_CREST_L, HEAD_TOP, BEAK_TIP);
    tri(NECK_CREST_L, BEAK_TIP, HEAD_THROAT);
    tri(NECK_CREST_L, HEAD_THROAT, NECK_CREST_BACK);

    tri(NECK_CREST_R, BEAK_TIP, HEAD_TOP);
    tri(NECK_CREST_R, HEAD_THROAT, BEAK_TIP);
    tri(NECK_CREST_R, NECK_CREST_BACK, HEAD_THROAT);

    // Tail (Straight, long, slender spear rising upward & backward to a needle point)
    const TAIL_BASE_L = [-0.045, 0.08, -0.28];
    const TAIL_BASE_R = [ 0.045, 0.08, -0.28];
    const TAIL_BASE_IN = [ 0, 0.02, -0.18];

    const TAIL_TIP = [0, 1.76, -1.02];

    tri(TAIL_BASE_L, TAIL_TIP, TAIL_BASE_IN);
    tri(TAIL_BASE_IN, TAIL_TIP, TAIL_BASE_R);
    tri(TAIL_BASE_R, TAIL_TIP, TAIL_BASE_L);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3));
    geometry.computeVertexNormals();

    // Crisp white/cream paper material matching hand-drawn paper in Image 2 & 4
    const material = new THREE.MeshStandardMaterial({
      color: 0xfbf8ee, // Crisp origami paper
      roughness: 0.85,
      metalness: 0.05,
      side: THREE.DoubleSide,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    meshRef.current = mesh;

    // Crisp dark ink crease edges (like hand-drawn pen ink in Image 2 & Image 4)
    const edgesGeo = new THREE.EdgesGeometry(geometry, 12);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x141414, // Dark notebook ink
      linewidth: 2,
    });
    const edgeLines = new THREE.LineSegments(edgesGeo, edgesMat);
    mesh.add(edgeLines);

    // Mouse drag rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!isDragging || !meshRef.current) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      meshRef.current.rotation.y += dx * 0.015;
      meshRef.current.rotation.x += dy * 0.015;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    mount.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    // Animation loop
    let animId;
    const startTime = performance.now();

    const animate = () => {
      const t = (performance.now() - startTime) * 0.001;
      if (meshRef.current) {
        if (!isDragging) {
          meshRef.current.rotation.y += 0.009;
        }
        meshRef.current.position.y = Math.sin(t * 1.8) * 0.05;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      edgesGeo.dispose();
    };
  }, [minimized]);

  const resetRotation = () => {
    if (meshRef.current) {
      meshRef.current.rotation.set(0, 0, 0);
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-cream border-2 border-ink text-ink shadow-xl hover:scale-110 transition-transform flex items-center gap-1.5 font-mono text-xs font-bold"
        title="Open 3D Origami Crane"
      >
        <Sparkles className="w-4 h-4 text-marker" />
        <span>3D Crane</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      <div className="relative w-52 rounded-2xl bg-paper/95 backdrop-blur-md border-2 border-ink shadow-2xl p-3.5 flex flex-col items-center">
        {/* Top Controls */}
        <div className="w-full flex items-center justify-end pb-1 mb-1 border-b border-ink/10">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={resetRotation}
              className="p-1 rounded text-pencil hover:text-ink hover:bg-cream transition-colors"
              title="Reset view angle"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              className="p-1 rounded text-pencil hover:text-ink hover:bg-cream transition-colors"
              title="Minimize"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 3D Canvas Mount */}
        <div
          ref={mountRef}
          className="w-44 h-40 cursor-grab active:cursor-grabbing"
          title="Drag to rotate 3D origami crane"
        />

        {/* Card Title & Interactive Gesture Hint */}
        <div className="w-full text-center mt-1">
          <h4 className="font-display font-extrabold text-xs text-ink tracking-tight uppercase">
            Classic Crane (折鶴)
          </h4>

          {/* Interactive Gesture Pill */}
          <div className="mt-2 flex items-center justify-center gap-1.5 py-1 px-2.5 rounded-full bg-cream border border-ink/15 font-mono text-[0.62rem] text-ink shadow-inner">
            <span className="text-marker font-bold">↺</span>
            <span>Hold & drag to rotate 360°</span>
          </div>
        </div>
      </div>
    </div>
  );
};
