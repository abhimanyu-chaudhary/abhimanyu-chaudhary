"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HologramCube() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 250;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Create Canvas Textures for Cube Faces
    const createFaceTexture = (text: string, color: string, glowColor: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      // Draw cyber frame border
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 236, 236);

      // Inner corners
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, 216, 216);

      // Crosshairs in corners
      ctx.beginPath();
      ctx.moveTo(30, 30); ctx.lineTo(45, 30);
      ctx.moveTo(30, 30); ctx.lineTo(30, 45);
      ctx.moveTo(226, 30); ctx.lineTo(211, 30);
      ctx.moveTo(226, 30); ctx.lineTo(226, 45);
      ctx.moveTo(30, 226); ctx.lineTo(45, 226);
      ctx.moveTo(30, 226); ctx.lineTo(30, 211);
      ctx.moveTo(226, 226); ctx.lineTo(211, 226);
      ctx.moveTo(226, 226); ctx.lineTo(226, 211);
      ctx.stroke();

      // Write Text
      ctx.font = "bold 24px Orbitron, monospace";
      ctx.fillStyle = text === "COMP SCI" || text === "ENGINEER" ? "#00ff66" : "#00e5ff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Simple text shadow glow
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 10;
      ctx.fillText(text, 128, 128);

      // Cyber dots decoration
      ctx.shadowBlur = 0;
      ctx.fillStyle = color;
      ctx.fillRect(124, 40, 8, 4);
      ctx.fillRect(124, 212, 8, 4);

      return new THREE.CanvasTexture(canvas);
    };

    const labels = ["WEB DEV", "REACT", "NEXT.JS", "COMP SCI", "3D INTERACT", "ENGINEER"];
    const colors = ["#00e5ff", "#00e5ff", "#00e5ff", "#00ff66", "#00e5ff", "#00ff66"];
    const glowColors = [
      "rgba(0, 229, 255, 0.5)",
      "rgba(0, 229, 255, 0.5)",
      "rgba(0, 229, 255, 0.5)",
      "rgba(0, 255, 102, 0.5)",
      "rgba(0, 229, 255, 0.5)",
      "rgba(0, 255, 102, 0.5)",
    ];

    const materials: THREE.MeshBasicMaterial[] = [];

    for (let i = 0; i < 6; i++) {
      const texture = createFaceTexture(labels[i], colors[i], glowColors[i]);
      materials.push(
        new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          opacity: 0.85,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        })
      );
    }

    // Geometry sizes
    const cubeSize = 80;
    const geometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
    const cubeMesh = new THREE.Mesh(geometry, materials);
    scene.add(cubeMesh);

    // Wireframe Outer Cube for Cyberpunk HUD effect
    const outerGeometry = new THREE.BoxGeometry(cubeSize + 6, cubeSize + 6, cubeSize + 6);
    const edges = new THREE.EdgesGeometry(outerGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    scene.add(wireframe);

    // Inner glowing sphere
    const sphereGeometry = new THREE.SphereGeometry(15, 16, 16);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff66,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const innerSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(innerSphere);

    // Mouse tracking for tilt effect
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onMouseMove = (event: MouseEvent) => {
      // Relative mouse offset inside viewport
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Base auto rotation
      cubeMesh.rotation.x += 0.003;
      cubeMesh.rotation.y += 0.005;

      wireframe.rotation.x -= 0.002;
      wireframe.rotation.y -= 0.003;

      innerSphere.rotation.y += 0.015;

      // Mouse interactivity tilt
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate group towards mouse
      cubeMesh.rotation.z = mouse.x * 0.25;
      wireframe.rotation.z = mouse.x * 0.25;

      scene.rotation.x = mouse.y * 0.2;
      scene.rotation.y = mouse.x * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      materials.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
      geometry.dispose();
      outerGeometry.dispose();
      edges.dispose();
      lineMaterial.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "320px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* HUD Corner Deco markers in CSS */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#00e5ff] opacity-60"></div>
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#00e5ff] opacity-60"></div>
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#00e5ff] opacity-60"></div>
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#00e5ff] opacity-60"></div>
    </div>
  );
}
