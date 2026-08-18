import React from "react";

export default function ParticlesBg() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover opacity-40 dark:opacity-50"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-white/20 dark:bg-black/40" />
    </div>
  );
}