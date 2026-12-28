import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Fundo 3D institucional em Three.js para o cartão principal do Painel BCB 2026:
 * - Cofre geométrico dourado/azul (icosaedro + anéis orbitais)
 * - 10 esferas orbitando representando as 10 disciplinas do Edital nº 02/2026
 * - Rede sutil de partículas, parallax por ponteiro, pausa automática fora da tela
 *   e fallback seguro se WebGL não estiver disponível ou reduced-motion estiver ativo.
 */
export const ThreeHeroScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf7d16c, 1.5);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.6, 20);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    // Master group shifted slightly right on wide screens so text on left stays super clean
    const master = new THREE.Group();
    scene.add(master);

    const disposables: { dispose: () => void }[] = [];

    // Central translucent crystal vault
    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e6091,
      emissive: 0x0b3b60,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.25,
      transparent: true,
      opacity: 0.55,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    master.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // Golden wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf7d16c,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    master.add(wireMesh);
    disposables.push(wireGeo, wireMat);

    // Two sleek orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.022, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xf7d16c,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = 0.28;
    master.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    const ring2Geo = new THREE.TorusGeometry(2.95, 0.016, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.36,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = 0.4;
    master.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    // 10 Discipline orbiting nodes
    const disciplineColors = [
      0x60a5fa, 0x34d399, 0x38bdf8, 0xfbbf24, 0xf472b6,
      0xa78bfa, 0x2dd4bf, 0xfb923c, 0xf7d16c, 0x818cf8,
    ];
    const nodeGeo = new THREE.SphereGeometry(0.11, 14, 14);
    disposables.push(nodeGeo);

    const orbitNodes: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    disciplineColors.forEach((hex, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.5,
        roughness: 0.2,
        metalness: 0.4,
      });
      disposables.push(mat);
      const mesh = new THREE.Mesh(nodeGeo, mat);
      master.add(mesh);
      orbitNodes.push({
        mesh,
        radius: idx % 2 === 0 ? 2.35 : 2.95,
        speed: (idx % 2 === 0 ? 0.32 : -0.22) + idx * 0.015,
        phase: (idx / disciplineColors.length) * Math.PI * 2,
        tilt: idx % 2 === 0 ? 0.55 : -0.45,
      });
    });

    // Subtle background starfield particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposables.push(starGeo, starMat);

    // Resize handling
    const updateSize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      // Shift 3D composition to the right on wider viewports so hero text stays crisp
      master.position.x = width > 560 ? 2.2 : 0.85;
      master.scale.setScalar(width > 560 ? 1.0 : 0.78);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    // Pause when scrolled out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Subtle pointer parallax
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const positionNodes = (t: number) => {
      for (const n of orbitNodes) {
        const angle = n.phase + t * n.speed;
        n.mesh.position.set(
          Math.cos(angle) * n.radius,
          Math.sin(angle) * n.radius * Math.sin(n.tilt),
          Math.sin(angle) * n.radius * Math.cos(n.tilt)
        );
      }
    };

    positionNodes(0);
    renderer.render(scene, camera);

    if (!reducedMotion) {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible) return;
        const t = clock.getElapsedTime();

        coreMesh.rotation.y = t * 0.24;
        coreMesh.rotation.x = t * 0.14;
        wireMesh.rotation.y = -t * 0.16;
        wireMesh.rotation.z = t * 0.08;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.12;
        stars.rotation.y = t * 0.02;

        master.rotation.y += (targetX - master.rotation.y) * 0.05;
        master.rotation.x += (targetY - master.rotation.x) * 0.05;

        positionNodes(t);
        renderer.render(scene, camera);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return <div ref={containerRef} className="three-hero-canvas" aria-hidden="true" />;
};
