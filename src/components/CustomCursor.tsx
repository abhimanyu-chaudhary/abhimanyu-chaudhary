"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      // Dot follows immediately
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Eased ring follow animation
    let animId: number;
    const updateRing = () => {
      // Linear interpolation (lerp)
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      animId = requestAnimationFrame(updateRing);
    };
    updateRing();

    // Hover state scale
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.borderColor = "var(--neon-green)";
        ring.style.boxShadow = "0 0 15px var(--neon-green-glow)";
      } else {
        ring.style.width = "20px";
        ring.style.height = "20px";
        ring.style.borderColor = "var(--neon-cyan)";
        ring.style.boxShadow = "0 0 10px var(--neon-cyan-glow)";
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor hidden md:block"
        style={{
          position: "fixed",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 999999,
          borderRadius: "50%",
          border: "1px solid var(--neon-cyan)",
          boxShadow: "0 0 10px var(--neon-cyan-glow)",
          width: "20px",
          height: "20px",
          transition: "width 0.2s, height 0.2s, border-color 0.2s, box-shadow 0.2s",
        }}
      />
      <div
        ref={dotRef}
        className="custom-cursor-dot hidden md:block"
        style={{
          position: "fixed",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 999999,
          borderRadius: "50%",
          backgroundColor: "var(--neon-green)",
          boxShadow: "0 0 5px var(--neon-green-glow)",
          width: "4px",
          height: "4px",
        }}
      />
    </>
  );
}
