import React, { useEffect, useRef } from 'react';

interface MagicParticlesProps {
  active: boolean;
  intensity?: 'idle' | 'burst' | 'active';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  maxAlpha: number;
  decay: number;
  rotation: number;
  rotSpeed: number;
}

export const MagicParticles: React.FC<MagicParticlesProps> = ({
  active,
  intensity = 'idle',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 300;
      canvas.height = canvas.parentElement?.clientHeight || 300;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = [
      '#fbbf24', // Amber
      '#f59e0b', // Gold
      '#38bdf8', // Cyan
      '#818cf8', // Indigo
      '#fef08a', // Light Gold
      '#e0f2fe', // Ice Blue
    ];

    const createParticle = (burst = false): Particle => {
      const width = canvas.width;
      const height = canvas.height;
      const x = width / 2 + (Math.random() - 0.5) * (burst ? 120 : 60);
      const y = height * 0.75 + (Math.random() - 0.5) * 40;

      return {
        x,
        y,
        size: Math.random() * (burst ? 4.5 : 2.5) + 1,
        speedX: (Math.random() - 0.5) * (burst ? 5 : 1.5),
        speedY: -Math.random() * (burst ? 6 : 2) - 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.5,
        maxAlpha: Math.random() * 0.5 + 0.5,
        decay: Math.random() * 0.015 + 0.005,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
      };
    };

    // Pre-populate particles
    const count = intensity === 'burst' ? 80 : intensity === 'active' ? 45 : 20;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(intensity === 'burst'));
    }

    let time = 0;

    const render = () => {
      time += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw glowing magic circle on canvas bottom when active/burst
      if (active || intensity === 'burst') {
        const cx = canvas.width / 2;
        const cy = canvas.height * 0.85;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.35); // Ellipse

        // Outer golden glow
        const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, 100);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.4)');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.2)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, 100, 0, Math.PI * 2);
        ctx.fill();

        // Rotating magic rings
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 65, time * 0.8, time * 0.8 + Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, 80, -time * 1.2, -time * 1.2 + Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      // Render & update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX + Math.sin(time + p.y * 0.02) * 0.8;
        p.y += p.speedY;
        p.alpha -= p.decay;
        p.rotation += p.rotSpeed;

        if (p.alpha <= 0 || p.y < 0) {
          particles[i] = createParticle(intensity === 'burst');
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          // Draw star-shaped sparkle or circle
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.size * 3;

          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Sparkle cross ray for larger particles
          if (p.size > 2.5) {
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(-p.size * 2, 0);
            ctx.lineTo(p.size * 2, 0);
            ctx.moveTo(0, -p.size * 2);
            ctx.lineTo(0, p.size * 2);
            ctx.stroke();
          }

          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
