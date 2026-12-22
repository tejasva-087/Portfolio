"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";

export default function LanyardCard({
  imageSrc = "/avatar.png",
  alt = "Tejasva Khandelwal",
}) {
  const containerRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const physics = useRef({
    angle: 6,
    velocity: 0,
    isDragging: false,
    lastPointerX: 0,
  });

  useEffect(() => {
    let rafId;
    const gravity = 0.045;
    const damping = 0.965;

    const tick = () => {
      const p = physics.current;
      if (!p.isDragging) {
        const acceleration =
          -gravity * Math.sin((p.angle * Math.PI) / 180) * 60;
        p.velocity += acceleration;
        p.velocity *= damping;
        p.angle += p.velocity;

        if (Math.abs(p.angle) < 0.05 && Math.abs(p.velocity) < 0.05) {
          p.angle = 0;
          p.velocity = 0;
        }
        setAngle(p.angle);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = useCallback((e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    physics.current.isDragging = true;
    physics.current.lastPointerX = e.clientX;
    physics.current.velocity = 0;
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!physics.current.isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const pivotX = rect.left + rect.width / 2;
    const pivotY = rect.top;

    const dx = e.clientX - pivotX;
    const dy = Math.max(e.clientY - pivotY, 40);

    const rawAngle = -(Math.atan2(dx, dy) * 180) / Math.PI;
    const clampedAngle = Math.max(-42, Math.min(42, rawAngle));

    const deltaX = e.clientX - physics.current.lastPointerX;
    physics.current.velocity = -deltaX * 0.25;
    physics.current.lastPointerX = e.clientX;
    physics.current.angle = clampedAngle;

    setAngle(clampedAngle);
  }, []);

  const handlePointerUp = useCallback(() => {
    physics.current.isDragging = false;
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full select-none flex-col items-center justify-center overflow-hidden touch-none py-6"
    >
      {/* Top Metal Grommet / Anchor */}
      <div className="z-20 -mt-1.5 h-3.5 w-8 rounded-b-md border-2 border-t-0 border-neutral-900 bg-neutral-900" />

      {/* Swinging Assembly */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: "top center",
        }}
        className={`flex flex-col items-center ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Lanyard Strap */}
        <div className="flex flex-col items-center">
          <div className="h-9 w-4 border-x-2 border-neutral-900 bg-neutral-100" />
          <div className="h-2.5 w-5 rounded-t-sm border-2 border-neutral-900 bg-neutral-300" />
          <div className="h-2.5 w-2.5 border-x-2 border-b-2 border-neutral-900 bg-neutral-400" />
        </div>

        {/* Standing Portrait ID Badge Card */}
        <div className="relative -mt-0.5 flex h-72 w-44 flex-col rounded-xl border-2 border-neutral-900 bg-neutral-50 p-2.5 text-neutral-900 shadow-[4px_4px_0px_var(--color-neutral-900)]">
          {/* Slot Hole */}
          <div className="mx-auto mb-2 h-2 w-10 shrink-0 rounded-full border-2 border-neutral-900 bg-red-500" />

          {/* Image Container (fills remaining height cleanly) */}
          <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-lg border-2 border-neutral-900 bg-neutral-200">
            <Image
              src={imageSrc}
              alt={alt}
              fill
              sizes="176px"
              draggable={false}
              className="object-cover"
            />
          </div>

          {/* Card Footer */}
          <div className="mt-2 shrink-0">
            <p className="truncate text-xs font-black uppercase leading-tight tracking-tight">
              Tejasva Khandelwal
            </p>
            <p className="text-[10px] font-bold text-neutral-600">India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
