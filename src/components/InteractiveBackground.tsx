"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    
    // Smooth fade background
    scene.fog = new THREE.FogExp2(0x040406, 0.0015);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Particle Configuration
    const particleCount = 120;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    const boxSize = 600;

    for (let i = 0; i < particleCount; i++) {
      // Random position in 3D box
      positions[i * 3] = (Math.random() - 0.5) * boxSize;
      positions[i * 3 + 1] = (Math.random() - 0.5) * boxSize;
      positions[i * 3 + 2] = (Math.random() - 0.5) * boxSize;

      // Random velocities
      velocities.push({
        x: (Math.random() - 0.5) * 0.5,
        y: (Math.random() - 0.5) * 0.5,
        z: (Math.random() - 0.5) * 0.5,
      });
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    // Create particle material (glowing cyan squares/circles)
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 3,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particleSystem);

    // Lines geometry to connect close particles
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
    });

    const lineGeometry = new THREE.BufferGeometry();
    const lineSystem = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSystem);

    // Mouse interactivity
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onMouseMove = (event: MouseEvent) => {
      mouse.targetX = event.clientX - windowHalfX;
      mouse.targetY = event.clientY - windowHalfY;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Handle Window Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse camera tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x += (mouse.x * 0.15 - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y * 0.15 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Slowly rotate the entire system
      particleSystem.rotation.y += 0.0005;
      lineSystem.rotation.y += 0.0005;

      const positionsAttr = particlesGeometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;

      const linePositions: number[] = [];

      // Repulsion radius from camera/mouse pointer projected in 3D
      const repeller = new THREE.Vector3(
        (mouse.x / windowHalfX) * 200,
        (-mouse.y / windowHalfY) * 200,
        0
      );

      for (let i = 0; i < particleCount; i++) {
        let x = positionsAttr.getX(i);
        let y = positionsAttr.getY(i);
        let z = positionsAttr.getZ(i);

        // Update positions based on velocity
        x += velocities[i].x;
        y += velocities[i].y;
        z += velocities[i].z;

        // Boundary check (wrap around)
        const limit = boxSize / 2;
        if (Math.abs(x) > limit) velocities[i].x *= -1;
        if (Math.abs(y) > limit) velocities[i].y *= -1;
        if (Math.abs(z) > limit) velocities[i].z *= -1;

        // Mouse repulsion
        const particlePos = new THREE.Vector3(x, y, z);
        const distToMouse = particlePos.distanceTo(repeller);
        if (distToMouse < 120) {
          const forceDir = new THREE.Vector3().subVectors(particlePos, repeller).normalize();
          const forceStrength = (120 - distToMouse) * 0.05;
          x += forceDir.x * forceStrength;
          y += forceDir.y * forceStrength;
          z += forceDir.z * forceStrength;
        }

        positionsAttr.setXYZ(i, x, y, z);
      }

      positionsAttr.needsUpdate = true;

      // Find pairs that are close and connect them
      const maxDistance = 90;
      for (let i = 0; i < particleCount; i++) {
        const x1 = positionsAttr.getX(i);
        const y1 = positionsAttr.getY(i);
        const z1 = positionsAttr.getZ(i);

        for (let j = i + 1; j < particleCount; j++) {
          const x2 = positionsAttr.getX(j);
          const y2 = positionsAttr.getY(j);
          const z2 = positionsAttr.getZ(j);

          const dx = x1 - x2;
          const dy = y1 - y2;
          const dz = z1 - z2;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistance * maxDistance) {
            linePositions.push(x1, y1, z1, x2, y2, z2);
          }
        }
      }

      lineGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );

      renderer.render(scene, camera);
    };

    animate();

    // Cleanups
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      particleMaterial.dispose();
      particlesGeometry.dispose();
      lineMaterial.dispose();
      lineGeometry.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}
