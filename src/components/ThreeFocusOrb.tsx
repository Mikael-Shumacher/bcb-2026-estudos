import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeFocusOrbProps {
  active: boolean;
}

/**
 * Orbe 3D Respiratório de Foco (Three.js) acoplado ao Pomodoro:
 * - Pulsa suavemente no ritmo de respiração calma (4s inspira / 4s expira) quando o foco está ativo
 * - Muda de azul sereno (pausado) para esmeralda-dourado energético (em foco)
 */
export const ThreeFocusOrb: React.FC<ThreeFocusOrbProps> = ({ active }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0, 4.4);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.9));
    const key = new THREE.DirectionalLight(0xf7d16c, 1.4);
    key.position.set(3, 4, 5);
    scene.add(key);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    const knotGeo = track(new THREE.TorusKnotGeometry(0.82, 0.24, 96, 16));
    const knotMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0b4f8a,
        emissiveIntensity: 0.55,
        metalness: 0.45,
        roughness: 0.2,
      })
    );
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    const auraGeo = track(new THREE.IcosahedronGeometry(1.42, 1));
    const auraMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
    );
    const aura = new THREE.Mesh(auraGeo, auraMat);
    scene.add(aura);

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

    const colorIdle = new THREE.Color(0x0ea5e9);
    const colorActive = new THREE.Color(0x10b981);
    const emissiveIdle = new THREE.Color(0x0b4f8a);
    const emissiveActive = new THREE.Color(0xd97706);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      const isRun = activeRef.current;

      // 8-second calm breathing wave (4s inhale / 4s exhale)
      const breath = 1 + Math.sin(t * ((Math.PI * 2) / 8)) * (isRun ? 0.14 : 0.04);
      knot.scale.setScalar(breath);
      aura.scale.setScalar(0.95 + (breath - 1) * 1.4);

      knot.rotation.y = t * (isRun ? 0.55 : 0.18);
      knot.rotation.x = t * (isRun ? 0.28 : 0.1);
      aura.rotation.y = -t * 0.15;

      knotMat.color.lerp(isRun ? colorActive : colorIdle, 0.06);
      knotMat.emissive.lerp(isRun ? emissiveActive : emissiveIdle, 0.06);
      auraMat.color.lerp(isRun ? colorActive : colorIdle, 0.06);

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return <div ref={containerRef} className="three-focus-orb" aria-hidden="true" />;
};
