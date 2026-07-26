import React, { useEffect, useRef } from 'react';

interface SmokeEffectProps {
  active: boolean;
  isEmerging: boolean;
  className?: string;
}

interface SmokeParticle {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  vx: number;
  vy: number;
  alpha: number;
  rotation: number;
  vRot: number;
  hue: number;
}

export const SmokeEffect: React.FC<SmokeEffectProps> = ({
  active,
  isEmerging,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: SmokeParticle[] = [];

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 320;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    resize();
    window.addEventListener('resize', resize);

    const createSmokeParticle = (): SmokeParticle => {
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.82; // Spout location near bottom

      return {
        x: cx + (Math.random() - 0.5) * 20,
        y: cy + (Math.random() - 0.5) * 10,
        radius: Math.random() * 12 + 10,
        maxRadius: Math.random() * 50 + 40,
        vx: (Math.random() - 0.5) * (isEmerging ? 2.5 : 1.2),
        vy: -Math.random() * (isEmerging ? 3.5 : 2.0) - 1.5,
        alpha: 0.8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        hue: Math.random() > 0.5 ? 190 : 215, // Cyan to Blue/Indigo
      };
    };

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (active || isEmerging) {
        // Spawn rate based on state
        const spawnCount = isEmerging ? 3 : 1;
        if (tick % (isEmerging ? 2 : 4) === 0) {
          for (let k = 0; k < spawnCount; k++) {
            particles.push(createSmokeParticle());
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx + Math.sin(tick * 0.05 + p.y * 0.01) * 0.8;
        p.y += p.vy;
        p.radius += 0.45;
        p.alpha -= 0.008;
        p.rotation += p.vRot;

        if (p.alpha <= 0 || p.radius >= p.maxRadius) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Volumetric radial gradient smoke puff
        const grad = ctx.createRadialGradient(0, 0, p.radius * 0.1, 0, 0, p.radius);
        grad.addColorStop(0, `hsla(${p.hue}, 95%, 70%, 0.6)`);
        grad.addColorStop(0.4, `hsla(${p.hue + 15}, 85%, 50%, 0.35)`);
        grad.addColorStop(0.8, `hsla(${p.hue + 30}, 90%, 30%, 0.1)`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [active, isEmerging]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
