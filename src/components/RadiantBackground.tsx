'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  fadeSpeed: number;
  color: string;
}

interface Orb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  colorStart: string;
  colorEnd: string;
  targetX: number;
  targetY: number;
}

export default function RadiantBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Color Palettes
    const colors = [
      'rgba(139, 92, 246, 0.4)', // Violet
      'rgba(6, 182, 212, 0.35)', // Cyan
      'rgba(236, 72, 153, 0.3)',  // Pink
      'rgba(167, 139, 250, 0.25)', // Lavender
    ];

    // Particle field
    const particles: Particle[] = [];
    const maxParticles = 80;

    // Fluid Orbs
    const orbs: Orb[] = [
      {
        x: width * 0.25,
        y: height * 0.3,
        radius: Math.min(width, height) * 0.4,
        vx: 0.4,
        vy: 0.3,
        colorStart: 'rgba(139, 92, 246, 0.12)',
        colorEnd: 'rgba(139, 92, 246, 0)',
        targetX: width * 0.25,
        targetY: height * 0.3,
      },
      {
        x: width * 0.75,
        y: height * 0.4,
        radius: Math.min(width, height) * 0.45,
        vx: -0.3,
        vy: 0.5,
        colorStart: 'rgba(6, 182, 212, 0.12)',
        colorEnd: 'rgba(6, 182, 212, 0)',
        targetX: width * 0.75,
        targetY: height * 0.4,
      },
      {
        x: width * 0.5,
        y: height * 0.8,
        radius: Math.min(width, height) * 0.35,
        vx: 0.5,
        vy: -0.4,
        colorStart: 'rgba(236, 72, 153, 0.1)',
        colorEnd: 'rgba(236, 72, 153, 0)',
        targetX: width * 0.5,
        targetY: height * 0.8,
      },
    ];

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    function createParticle(randomY = false): Particle {
      const size = Math.random() * 2 + 0.5;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10,
        size,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: -(Math.random() * 0.3 + 0.1),
        alpha: Math.random() * 0.5 + 0.2,
        fadeSpeed: Math.random() * 0.005 + 0.002,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    // Resize Handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Update orb bounds
      orbs[0].radius = Math.min(width, height) * 0.4;
      orbs[1].radius = Math.min(width, height) * 0.45;
      orbs[2].radius = Math.min(width, height) * 0.35;
    };

    window.addEventListener('resize', handleResize);

    // Mouse Tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Render loop
    const animate = () => {
      // Clear with obsidian background
      ctx.fillStyle = '#030207';
      ctx.fillRect(0, 0, width, height);

      // Draw horizontal overlay grid lines
      drawGrid(ctx);

      // Mouse position easing (lerp)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // 1. Draw glowing background fluid orbs
      orbs.forEach((orb) => {
        // Organic wandering
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce off bounds
        if (orb.x < -orb.radius || orb.x > width + orb.radius) orb.vx *= -1;
        if (orb.y < -orb.radius || orb.y > height + orb.radius) orb.vy *= -1;

        // React gently to mouse if active
        if (mouse.active) {
          const dx = mouse.x - orb.x;
          const dy = mouse.y - orb.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 400) {
            // Push orb slightly away
            orb.x -= (dx / dist) * 0.3;
            orb.y -= (dy / dist) * 0.3;
          }
        }

        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        gradient.addColorStop(0, orb.colorStart);
        gradient.addColorStop(1, orb.colorEnd);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw & update floating stars/particles
      particles.forEach((p, idx) => {
        // Float upwards
        p.x += p.speedX;
        p.y += p.speedY;

        // Interactive repulsion
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            p.x -= (dx / dist) * force * 1.5;
            p.y -= (dy / dist) * force * 1.5;
          }
        }

        // Twinkle alpha
        p.alpha += p.fadeSpeed;
        if (p.alpha > 0.8 || p.alpha < 0.2) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Recycle particles out of bounds
        if (p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles[idx] = createParticle(false);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    function drawGrid(context: CanvasRenderingContext2D) {
      context.strokeStyle = 'rgba(255, 255, 255, 0.008)';
      context.lineWidth = 1;
      const gridSize = 50;

      for (let x = 0; x < width; x += gridSize) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }
    }

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
