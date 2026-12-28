import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface ProgressPillarItem {
  label: string;
  pct: number; // 0..100
  color: string;
}

interface ThreeProgressGlobeProps {
  items: ProgressPillarItem[];
  overallPct: number;
}

/**
 * Mapa 3D Interativo de Evolução por Disciplina (Three.js):
 * - 10 pilares luminosos radiais erguidos proporcionalmente ao domínio/acerto real em cada matéria
 * - Núcleo central giratório proporcional à prontidão geral
 * - Arraste 360° com mouse ou dedo!
 */
export const ThreeProgressGlobe: React.FC<ThreeProgressGlobeProps> = ({ items, overallPct }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x071526, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 4.1, 6.4);
    camera.lookAt(0, 0.25, 0);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.85));
    const dir = new THREE.DirectionalLight(0xffffff, 1.3);
    dir.position.set(5, 8, 6);
    scene.add(dir);
    const point = new THREE.PointLight(0x38bdf8, 1.6, 20);
    point.position.set(-4, 4, 4);
    scene.add(point);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    const root = new THREE.Group();
    scene.add(root);

    // Base radar rings
    [1.1, 2.25, 3.1].forEach((rad, i) => {
      const rGeo = track(new THREE.RingGeometry(rad - 0.025, rad, 64));
      const rMat = track(
        new THREE.MeshBasicMaterial({
          color: i === 1 ? 0x38bdf8 : 0x1e3a5f,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: i === 1 ? 0.65 : 0.45,
        })
      );
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.9;
      root.add(ring);
    });

    // Central Readiness Crystal
    const centerGeo = track(new THREE.OctahedronGeometry(0.62, 1));
    const centerMat = track(
      new THREE.MeshStandardMaterial({
        color: overallPct >= 70 ? 0x10b981 : overallPct >= 40 ? 0xf59e0b : 0x38bdf8,
        emissive: overallPct >= 70 ? 0x059669 : overallPct >= 40 ? 0xb45309 : 0x0284c7,
        emissiveIntensity: 0.65,
        metalness: 0.55,
        roughness: 0.2,
        flatShading: true,
      })
    );
    const centerCrystal = new THREE.Mesh(centerGeo, centerMat);
    centerCrystal.position.y = 0.2;
    root.add(centerCrystal);

    // Radial glowing pillars per subject
    const pillarTopPts: THREE.Vector3[] = [];
    const radius = 2.25;
    const pillars: { mesh: THREE.Mesh; baseY: number; idx: number }[] = [];

    items.forEach((item, idx) => {
      const ang = (idx / items.length) * Math.PI * 2;
      const x = Math.cos(ang) * radius;
      const z = Math.sin(ang) * radius;
      const h = 0.35 + (Math.max(0, Math.min(100, item.pct)) / 100) * 2.15;

      const geo = track(new THREE.CylinderGeometry(0.2, 0.24, h, 6));
      const col = new THREE.Color(item.color || '#38bdf8');
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 0.35 + (item.pct / 100) * 0.45,
          metalness: 0.35,
          roughness: 0.25,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      const baseY = -0.9 + h / 2;
      mesh.position.set(x, baseY, z);
      root.add(mesh);
      pillars.push({ mesh, baseY, idx });

      // Glowing cap sphere
      const capGeo = track(new THREE.SphereGeometry(0.11, 12, 12));
      const capMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(x, -0.9 + h + 0.14, z);
      root.add(cap);

      pillarTopPts.push(new THREE.Vector3(x, -0.9 + h + 0.14, z));
    });

    // Connect tops into a glowing 3D radar crown polygon
    if (pillarTopPts.length >= 3) {
      const closed = [...pillarTopPts, pillarTopPts[0]];
      const lineGeo = track(new THREE.BufferGeometry().setFromPoints(closed));
      const lineMat = track(
        new THREE.LineBasicMaterial({ color: 0xf7d16c, transparent: true, opacity: 0.78 })
      );
      root.add(new THREE.Line(lineGeo, lineMat));
    }

    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver((e) => {
      isVisible = e[0]?.isIntersecting ?? true;
    });
    io.observe(container);

    let isDragging = false;
    let lastX = 0;
    let rotY = 0.4;
    const el = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      el.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      el.releasePointerCapture?.(e.pointerId);
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      if (!isDragging) rotY += 0.004;
      root.rotation.y = rotY;
      centerCrystal.rotation.y = -t * 0.65;
      centerCrystal.position.y = 0.25 + Math.sin(t * 2) * 0.08;
      pillars.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(t * 1.8 + p.idx * 0.5) * 0.025;
      });
      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (el.parentElement === container) container.removeChild(el);
    };
  }, [items, overallPct]);

  if (webglFailed) return null;

  return (
    <div className="three-radar-wrap">
      <div ref={containerRef} className="three-radar-canvas" aria-label="Mapa 3D de domínio por disciplina" />
      <span className="three-lab-badge">Arraste o Radar 3D • Altura = Evolução Real</span>
    </div>
  );
};
