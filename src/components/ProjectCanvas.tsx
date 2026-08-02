import React, { useEffect, useRef } from 'react';

interface ProjectCanvasProps {
  seed?: number;
  title: string;
}

export const ProjectCanvas: React.FC<ProjectCanvasProps> = ({ seed = 1, title }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = 480);
    const height = (canvas.height = 300);

    // Fill dark base
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, width, height);

    // Draw geometric planes based on project seed
    if (seed === 1) {
      // Helix Ledger: Diagonal overlapping architectural planes in grey, white, charcoal
      ctx.fillStyle = '#d4d4d8';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(260, 0);
      ctx.lineTo(180, 300);
      ctx.lineTo(0, 300);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#27272a';
      ctx.beginPath();
      ctx.moveTo(260, 0);
      ctx.lineTo(480, 0);
      ctx.lineTo(480, 120);
      ctx.lineTo(230, 300);
      ctx.lineTo(180, 300);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#a1a1aa';
      ctx.beginPath();
      ctx.moveTo(480, 120);
      ctx.lineTo(480, 300);
      ctx.lineTo(230, 300);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#52525b';
      ctx.beginPath();
      ctx.moveTo(260, 0);
      ctx.lineTo(480, 120);
      ctx.lineTo(260, 300);
      ctx.closePath();
      ctx.fill();
    } else if (seed === 2) {
      // Spiral Mesh: Angular block structures
      ctx.fillStyle = '#27272a';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#e4e4e7';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(220, 0);
      ctx.lineTo(270, 300);
      ctx.lineTo(0, 300);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#71717a';
      ctx.beginPath();
      ctx.moveTo(220, 0);
      ctx.lineTo(480, 0);
      ctx.lineTo(480, 180);
      ctx.lineTo(270, 300);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.moveTo(270, 300);
      ctx.lineTo(480, 180);
      ctx.lineTo(480, 300);
      ctx.closePath();
      ctx.fill();
    } else {
      // Chronos Queue: Monochromatic grid intersections
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#d4d4d8';
      ctx.beginPath();
      ctx.moveTo(0, 100);
      ctx.lineTo(480, 0);
      ctx.lineTo(480, 150);
      ctx.lineTo(0, 250);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#52525b';
      ctx.beginPath();
      ctx.moveTo(0, 250);
      ctx.lineTo(480, 150);
      ctx.lineTo(480, 300);
      ctx.lineTo(0, 300);
      ctx.closePath();
      ctx.fill();
    }

    // Add noise texture over canvas
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 45;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);

    // Subtle dark border frame overlay
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);
  }, [seed, title]);

  return (
    <div className="relative overflow-hidden group border border-white/10 rounded-sm bg-zinc-950/80">
      <canvas
        ref={canvasRef}
        className="w-full h-auto object-cover grayscale brightness-90 contrast-125 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
    </div>
  );
};
