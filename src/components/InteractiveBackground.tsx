import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  shape: 'circle' | 'diamond' | 'ring' | 'plus';
  angle: number;
  spin: number;
  pulsePhase: number;
}

interface OrbitOrb {
  cxRatio: number;
  cyRatio: number;
  radius: number;
  speed: number;
  phase: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
  speed: number;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

const COLORS = ['#D95D24', '#F2B705', '#3D7A5A', '#3A5FA0', '#8C3B66'];

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let tick = 0;

    const mouse = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };
    const ripples: Ripple[] = [];
    const sparks: ClickSpark[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = Math.min(58, Math.max(28, Math.floor((width * height) / 30000)));
    const shapes: Particle['shape'][] = ['circle', 'circle', 'diamond', 'ring', 'plus'];

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: 2.1 + Math.random() * 2.5,
      color: COLORS[idx % COLORS.length],
      shape: shapes[idx % shapes.length],
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    const orbs: OrbitOrb[] = [
      { cxRatio: 0.16, cyRatio: 0.24, radius: 130, speed: 0.004, phase: 0, color: '#F2B705' },
      { cxRatio: 0.84, cyRatio: 0.34, radius: 155, speed: -0.0032, phase: 2.1, color: '#D95D24' },
      { cxRatio: 0.5, cyRatio: 0.78, radius: 140, speed: 0.0036, phase: 4.2, color: '#3D7A5A' },
    ];

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
      }
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      ripples.push(
        {
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          alpha: 0.6,
          color: '#D95D24',
          speed: 2.8,
        },
        {
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          alpha: 0.55,
          color: '#F2B705',
          speed: 1.9,
        }
      );

      for (let s = 0; s < 8; s++) {
        const angle = (Math.PI * 2 * s) / 8 + Math.random() * 0.25;
        const speed = 1.8 + Math.random() * 1.4;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.75,
          size: 2.2 + Math.random() * 1.5,
          color: COLORS[s % COLORS.length],
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick, { passive: true });

    const drawFrame = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor trailing halo
      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;
        const grad = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          8,
          mouse.smoothX,
          mouse.smoothY,
          210
        );
        grad.addColorStop(0, 'rgba(242, 183, 5, 0.14)');
        grad.addColorStop(0.5, 'rgba(217, 93, 36, 0.06)');
        grad.addColorStop(1, 'rgba(242, 183, 5, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.smoothX, mouse.smoothY, 210, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle dashed orbital geometry rings slowly rotating in background
      orbs.forEach((orb) => {
        const cx = orb.cxRatio * width;
        const cy = orb.cyRatio * height;
        const angle = orb.phase + (prefersReducedMotion ? 0 : tick * orb.speed * 60);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.setLineDash([5, 11]);
        ctx.arc(0, 0, orb.radius, 0, Math.PI * 2);
        ctx.strokeStyle = orb.color;
        ctx.globalAlpha = 0.14;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Orbiting satellite dot
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(orb.radius, 0, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = orb.color;
        ctx.globalAlpha = 0.35;
        ctx.fill();
        ctx.restore();
      });

      // Scroll-reactive drift offset
      const scrollDrift = window.scrollY * 0.04;

      // Update & render constellation particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 190 && dist > 1) {
              const pull = ((190 - dist) / 190) * 0.022;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }
        }

        const drawY = ((p.y - (scrollDrift % height) + height) % height);

        // Connect close particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qDrawY = ((q.y - (scrollDrift % height) + height) % height);
          const dx = p.x - q.x;
          const dy = drawY - qDrawY;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, drawY);
            ctx.lineTo(q.x, qDrawY);
            ctx.strokeStyle = `rgba(176, 155, 118, ${(1 - dist / 150) * 0.36})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect cursor to nearby particles
        if (mouse.active) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - drawY;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 195) {
            ctx.beginPath();
            ctx.moveTo(p.x, drawY);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(217, 93, 36, ${(1 - mdist / 195) * 0.34})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        // Draw animated geometric particle
        const breathe = prefersReducedMotion
          ? 1
          : 1 + Math.sin(tick * 1.8 + p.pulsePhase) * 0.18;

        ctx.save();
        ctx.translate(p.x, drawY);
        ctx.rotate(p.angle);
        ctx.scale(breathe, breathe);
        ctx.globalAlpha = 0.6;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else if (p.shape === 'diamond') {
          const s = p.radius * 1.45;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s, 0);
          ctx.lineTo(0, s);
          ctx.lineTo(-s, 0);
          ctx.closePath();
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.3;
          ctx.stroke();
        } else if (p.shape === 'plus') {
          const s = p.radius * 1.4;
          ctx.beginPath();
          ctx.moveTo(-s, 0);
          ctx.lineTo(s, 0);
          ctx.moveTo(0, -s);
          ctx.lineTo(0, s);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Click ripple rings & burst sparks
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += rip.speed;
        rip.alpha -= 0.014;
        if (rip.alpha <= 0) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rip.color;
        ctx.globalAlpha = rip.alpha;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        sp.alpha -= 0.022;
        if (sp.alpha <= 0) {
          sparks.splice(s, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.alpha;
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
