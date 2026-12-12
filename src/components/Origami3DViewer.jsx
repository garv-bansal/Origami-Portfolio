import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SectionLabel, Tape, Stamp, Hand } from './scrap';
import { Eye, RotateCcw, Palette, Layers } from 'lucide-react';

export const Origami3DViewer = () => {
  const mountRef = useRef(null);
  const [wireframe, setWireframe] = useState(false);
  const [materialType, setMaterialType] = useState('washi');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  // References for live Three.js scene updates
  const sceneRef = useRef(null);
  const meshRef = useRef(null);
  const wireframeMeshRef = useRef(null);
  const rendererRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight || 450;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 4.2);
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 1.8);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa5c4f5, 0.75);
    fillLight.position.set(-5, -2, -4);
    scene.add(fillLight);

    // 5. Origami Crane Geometry (Procedural Faceted BufferGeometry)
    // Modeled using traditional origami bird base coordinates
    const geometry = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      // Body Center Diamond
      0.0, 0.4, 0.0,   -0.5, 0.0, 0.0,    0.0, -0.6, 0.0,
      0.0, 0.4, 0.0,    0.0, -0.6, 0.0,   0.5, 0.0, 0.0,
      0.0, 0.4, 0.0,    0.0, -0.6, 0.0,  -0.5, 0.0, 0.0,
      0.0, 0.4, 0.0,    0.5, 0.0, 0.0,    0.0, -0.6, 0.0,

      // Left Wing
      0.0, 0.4, 0.0,   -1.8, 1.1, 0.3,   -0.5, 0.0, 0.0,
      0.0, 0.4, 0.0,   -0.5, 0.0, 0.0,   -1.8, 1.1, 0.3,
      -0.5, 0.0, 0.0,  -1.8, 1.1, 0.3,    0.0, -0.6, 0.0,
      -1.8, 1.1, 0.3,  -0.5, 0.0, 0.0,    0.0, -0.6, 0.0,

      // Right Wing
      0.0, 0.4, 0.0,    0.5, 0.0, 0.0,    1.8, 1.1, 0.3,
      0.0, 0.4, 0.0,    1.8, 1.1, 0.3,    0.5, 0.0, 0.0,
      0.5, 0.0, 0.0,    0.0, -0.6, 0.0,   1.8, 1.1, 0.3,
      1.8, 1.1, 0.3,    0.0, -0.6, 0.0,   0.5, 0.0, 0.0,

      // Neck & Head
      0.0, 0.4, 0.0,   -0.1, 1.2, 0.8,   -0.2, 0.6, 0.4,
      0.0, 0.4, 0.0,   -0.2, 0.6, 0.4,   -0.1, 1.2, 0.8,
      -0.1, 1.2, 0.8,  -0.35, 1.35, 1.1, -0.2, 0.6, 0.4, // Beak

      // Tail
      0.0, -0.4, 0.0,   0.1, 1.1, -0.7,   0.25, 0.5, -0.4,
      0.0, -0.4, 0.0,   0.25, 0.5, -0.4,  0.1, 1.1, -0.7,
    ]);

    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.computeVertexNormals();

    // Material generator
    const getMaterial = (type) => {
      switch (type) {
        case 'gold':
          return new THREE.MeshStandardMaterial({
            color: 0xdfab35,
            metalness: 0.85,
            roughness: 0.25,
            side: THREE.DoubleSide,
            flatShading: true,
          });
        case 'tant':
          return new THREE.MeshStandardMaterial({
            color: 0x9370db,
            metalness: 0.1,
            roughness: 0.7,
            side: THREE.DoubleSide,
            flatShading: true,
          });
        case 'blueprint':
          return new THREE.MeshStandardMaterial({
            color: 0x1b3a7a,
            emissive: 0x0a1e4a,
            roughness: 0.5,
            side: THREE.DoubleSide,
            flatShading: true,
          });
        case 'washi':
        default:
          return new THREE.MeshStandardMaterial({
            color: 0xfaf4e8,
            roughness: 0.85,
            metalness: 0.05,
            side: THREE.DoubleSide,
            flatShading: true,
          });
      }
    };

    const paperMesh = new THREE.Mesh(geometry, getMaterial('washi'));
    paperMesh.castShadow = true;
    paperMesh.receiveShadow = true;
    scene.add(paperMesh);
    meshRef.current = paperMesh;

    // Mountain & Valley crease overlay (wireframe edge geometry)
    const wireGeo = new THREE.WireframeGeometry(geometry);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x2f6bff,
      linewidth: 1.5,
      transparent: true,
      opacity: 0.4,
    });
    const wireLines = new THREE.LineSegments(wireGeo, wireMat);
    paperMesh.add(wireLines);
    wireframeMeshRef.current = wireLines;

    // Pedestal shadow plane
    const shadowGeo = new THREE.PlaneGeometry(5, 5);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.15 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.1;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Mouse drag interaction
    let previousMouseX = 0;
    let previousMouseY = 0;
    let dragging = false;

    const onPointerDown = (e) => {
      dragging = true;
      setIsDragging(true);
      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!dragging || !meshRef.current) return;
      const deltaX = e.clientX - previousMouseX;
      const deltaY = e.clientY - previousMouseY;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;

      previousMouseX = e.clientX;
      previousMouseY = e.clientY;
    };

    const onPointerUp = () => {
      dragging = false;
      setIsDragging(false);
    };

    mount.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize handler
    const handleResize = () => {
      if (!mount || !rendererRef.current) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      if (meshRef.current) {
        if (!dragging && autoRotate) {
          meshRef.current.rotation.y += 0.008;
        }
        // Subtle levitation float
        meshRef.current.position.y = Math.sin(elapsed * 1.8) * 0.08;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      mount.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
    };
  }, []);

  // Update material on selection
  useEffect(() => {
    if (!meshRef.current) return;
    switch (materialType) {
      case 'gold':
        meshRef.current.material.color.setHex(0xdfab35);
        meshRef.current.material.metalness = 0.85;
        meshRef.current.material.roughness = 0.25;
        break;
      case 'tant':
        meshRef.current.material.color.setHex(0x9370db);
        meshRef.current.material.metalness = 0.1;
        meshRef.current.material.roughness = 0.7;
        break;
      case 'blueprint':
        meshRef.current.material.color.setHex(0x1b3a7a);
        meshRef.current.material.metalness = 0.3;
        meshRef.current.material.roughness = 0.4;
        break;
      case 'washi':
      default:
        meshRef.current.material.color.setHex(0xfaf4e8);
        meshRef.current.material.metalness = 0.05;
        meshRef.current.material.roughness = 0.85;
        break;
    }
  }, [materialType]);

  // Toggle wireframe crease lines
  useEffect(() => {
    if (wireframeMeshRef.current) {
      wireframeMeshRef.current.visible = wireframe;
    }
  }, [wireframe]);

  const resetView = () => {
    if (meshRef.current) {
      meshRef.current.rotation.set(0, 0, 0);
    }
  };

  return (
    <section id="origami-3d" className="relative py-20 px-5 sm:px-8 border-b border-ink/10 bg-cream/50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <SectionLabel path="specimen-3d.obj">Interactive Paper Geometry</SectionLabel>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-ink mt-2">
              The 3D Kinetic Origami Engine
            </h2>
            <p className="font-mono text-sm text-pencil mt-2 max-w-xl">
              Drag to inspect the facet angles and mountain-valley dihedral folds of the classic Japanese Orizuru crane.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Stamp rotate={-3} color="var(--pen)">3D REALTIME WEBGL</Stamp>
            <Tape rotate={2} stripe>PURE PAPER MATHEMATICS</Tape>
          </div>
        </div>

        {/* 3D Canvas Box */}
        <div className="relative w-full h-[520px] rounded-2xl border-2 border-ink bg-paper shadow-2xl overflow-hidden dotgrid">
          {/* Three.js viewport */}
          <div
            ref={mountRef}
            className={`w-full h-full cursor-grab active:cursor-grabbing ${
              isDragging ? 'cursor-grabbing' : ''
            }`}
          />

          {/* Floating Controls HUD */}
          <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
            <div className="bg-paper/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-ink/20 shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
              <span className="font-mono text-xs text-ink font-semibold">1 Sheet · 0 Cuts · 22 Facets</span>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 bg-paper/95 backdrop-blur-md p-3.5 rounded-xl border border-ink/20 shadow-md">
            {/* Paper texture picker */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-pencil uppercase font-bold hidden sm:inline">Paper Type:</span>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'washi', label: 'Washi Cream', color: '#f3eee2' },
                  { id: 'gold', label: 'Metallic Foil', color: '#dfab35' },
                  { id: 'tant', label: 'Tant Purple', color: '#9370db' },
                  { id: 'blueprint', label: 'Blueprint', color: '#1b3a7a' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMaterialType(item.id)}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-medium border transition-all ${
                      materialType === item.id
                        ? 'border-ink bg-ink text-paper shadow-sm scale-105'
                        : 'border-ink/20 bg-cream text-ink hover:border-ink/50'
                    }`}
                  >
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 border border-ink/20 align-middle"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View options */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWireframe(!wireframe)}
                className={`p-2 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all ${
                  wireframe
                    ? 'border-pen bg-pen/10 text-pen font-bold'
                    : 'border-ink/20 bg-cream text-pencil hover:text-ink'
                }`}
                title="Toggle Mountain/Valley Crease Wireframe"
              >
                <Layers className="w-4 h-4" />
                <span className="hidden sm:inline">Creases</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                className={`p-2 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all ${
                  autoRotate
                    ? 'border-marker bg-marker/10 text-marker font-bold'
                    : 'border-ink/20 bg-cream text-pencil hover:text-ink'
                }`}
                title="Toggle Auto Rotation"
              >
                <RotateCcw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                <span className="hidden sm:inline">Spin</span>
              </button>

              <button
                type="button"
                onClick={resetView}
                className="p-2 rounded-lg border border-ink/20 bg-cream text-pencil hover:text-ink hover:border-ink text-xs font-mono"
                title="Reset Camera Angle"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
