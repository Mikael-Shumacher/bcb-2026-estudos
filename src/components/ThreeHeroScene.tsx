import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ContestThreeSceneConfig } from '../data/contestThemes';

interface ThreeHeroSceneProps {
  /** Valores entre 0 e 1 representando o domínio real em cada disciplina do edital */
  subjectMastery?: number[];
  /** Configuração visual 3D adaptada ao concurso ativo */
  themeScene?: ContestThreeSceneConfig;
}

/**
 * Constelação 3D adaptativa em Three.js para o Painel Principal:
 * - Geometria central, cores, anéis e iluminação mudam conforme o concurso ativo
 * - Esferas orbitando com brilho/escala conectados ao domínio real de cada disciplina
 * - Filamentos dinâmicos conectando o núcleo às disciplinas + starfield com parallax suave
 */
export const ThreeHeroScene: React.FC<ThreeHeroSceneProps> = ({ subjectMastery = [], themeScene }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const masteryRef = useRef<number[]>(subjectMastery);
  masteryRef.current = subjectMastery;
  const [webglFailed, setWebglFailed] = useState(false);

  const coreColor = themeScene?.coreColor ?? 0x1e6091;
  const emissiveColor = themeScene?.emissiveColor ?? 0x0b3b60;
  const accentColor = themeScene?.accentColor ?? 0xf7d16c;
  const rimColor = themeScene?.rimColor ?? 0x38bdf8;
  const shape = themeScene?.shape ?? 'icosahedron';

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
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.92));
    const keyLight = new THREE.DirectionalLight(accentColor, 1.65);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(rimColor, 1.95, 22);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const master = new THREE.Group();
    scene.add(master);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    // Inner glowing energy core
    const innerGeo = track(new THREE.OctahedronGeometry(0.68, 0));
    const innerMat = track(
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.62,
        metalness: 0.65,
        roughness: 0.2,
      })
    );
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    master.add(innerCore);

    // Translucent crystal vault shaped per contest identity
    let coreGeo: THREE.BufferGeometry;
    let wireGeo: THREE.BufferGeometry;
    if (shape === 'octahedron') {
      coreGeo = track(new THREE.OctahedronGeometry(1.48, 0));
      wireGeo = track(new THREE.OctahedronGeometry(1.74, 0));
    } else if (shape === 'dodecahedron') {
      coreGeo = track(new THREE.DodecahedronGeometry(1.36, 0));
      wireGeo = track(new THREE.DodecahedronGeometry(1.62, 0));
    } else if (shape === 'torusKnot') {
      coreGeo = track(new THREE.TorusKnotGeometry(0.95, 0.28, 72, 12));
      wireGeo = track(new THREE.IcosahedronGeometry(1.76, 1));
    } else if (shape === 'sphereGrid') {
      coreGeo = track(new THREE.SphereGeometry(1.28, 18, 14));
      wireGeo = track(new THREE.SphereGeometry(1.56, 16, 12));
    } else {
      coreGeo = track(new THREE.IcosahedronGeometry(1.38, 1));
      wireGeo = track(new THREE.IcosahedronGeometry(1.6, 1));
    }

    const coreMat = track(
      new THREE.MeshPhysicalMaterial({
        color: coreColor,
        emissive: emissiveColor,
        emissiveIntensity: 0.48,
        metalness: 0.35,
        roughness: 0.22,
        transparent: true,
        opacity: 0.5,
        flatShading: shape !== 'sphereGrid' && shape !== 'torusKnot',
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    master.add(coreMesh);

    // Accent wireframe shell
    const wireMat = track(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.42,
      })
    );
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    master.add(wireMesh);

    // Two sleek orbital rings
    const ring1Geo = track(new THREE.TorusGeometry(2.38, 0.022, 12, 96));
    const ring1Mat = track(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.56,
      })
    );
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = 0.28;
    master.add(ring1);

    const ring2Geo = track(new THREE.TorusGeometry(2.98, 0.018, 12, 96));
    const ring2Mat = track(
      new THREE.MeshBasicMaterial({
        color: rimColor,
        transparent: true,
        opacity: 0.42,
      })
    );
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = 0.4;
    master.add(ring2);

    // 10 Discipline orbiting nodes + constellation lines back to center
    const disciplineColors = [
      0x60a5fa, 0x34d399, 0x38bdf8, 0xfbbf24, 0xf472b6,
      0xa78bfa, 0x2dd4bf, 0xfb923c, 0xf7d16c, 0x818cf8,
    ];
    const nodeGeo = track(new THREE.SphereGeometry(0.115, 16, 16));

    const orbitNodes: {
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      radius: number;
      speed: number;
      phase: number;
      tilt: number;
      index: number;
    }[] = [];

    disciplineColors.forEach((hex, idx) => {
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.5,
          roughness: 0.2,
          metalness: 0.45,
        })
      );
      const mesh = new THREE.Mesh(nodeGeo, mat);
      master.add(mesh);
      orbitNodes.push({
        mesh,
        mat,
        radius: idx % 2 === 0 ? 2.38 : 2.98,
        speed: (idx % 2 === 0 ? 0.32 : -0.22) + idx * 0.015,
        phase: (idx / disciplineColors.length) * Math.PI * 2,
        tilt: idx % 2 === 0 ? 0.55 : -0.45,
        index: idx,
      });
    });

    // Dynamic constellation filaments from center to each orbiting discipline
    const filamentPositions = new Float32Array(orbitNodes.length * 2 * 3);
    const filamentGeo = track(new THREE.BufferGeometry());
    filamentGeo.setAttribute('position', new THREE.BufferAttribute(filamentPositions, 3));
    const filamentMat = track(
      new THREE.LineBasicMaterial({
        color: rimColor,
        transparent: true,
        opacity: 0.24,
      })
    );
    const filaments = new THREE.LineSegments(filamentGeo, filamentMat);
    master.add(filaments);

    // Subtle background starfield
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const starGeo = track(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMat = track(
      new THREE.PointsMaterial({
        color: 0xe0f2fe,
        size: 0.055,
        transparent: true,
        opacity: 0.58,
      })
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const updateSize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      master.position.x = width > 560 ? 2.25 : 0.9;
      master.scale.setScalar(width > 560 ? 1.02 : 0.78);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.52;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.36;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const positionNodes = (t: number) => {
      const mArr = masteryRef.current;
      const attr = filamentGeo.getAttribute('position') as THREE.BufferAttribute;
      for (const n of orbitNodes) {
        const angle = n.phase + t * n.speed;
        const x = Math.cos(angle) * n.radius;
        const y = Math.sin(angle) * n.radius * Math.sin(n.tilt);
        const z = Math.sin(angle) * n.radius * Math.cos(n.tilt);
        n.mesh.position.set(x, y, z);

        const mastery = Math.max(0, Math.min(1, mArr[n.index] ?? 0.25));
        const scale = 0.85 + mastery * 0.75 + Math.sin(t * 2.4 + n.index) * 0.06;
        n.mesh.scale.setScalar(scale);
        n.mat.emissiveIntensity = 0.38 + mastery * 0.85;

        const base = n.index * 6;
        filamentPositions[base] = 0;
        filamentPositions[base + 1] = 0;
        filamentPositions[base + 2] = 0;
        filamentPositions[base + 3] = x;
        filamentPositions[base + 4] = y;
        filamentPositions[base + 5] = z;
      }
      attr.needsUpdate = true;
    };

    positionNodes(0);
    renderer.render(scene, camera);

    if (!reducedMotion) {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible) return;
        const t = clock.getElapsedTime();

        innerCore.rotation.y = -t * 0.55;
        innerCore.rotation.x = t * 0.35;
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
  }, [coreColor, emissiveColor, accentColor, rimColor, shape]);

  if (webglFailed) return null;

  return <div ref={containerRef} className="three-hero-canvas" aria-hidden="true" />;
};
