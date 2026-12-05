import { useEffect, useRef } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface TileParticle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  a: number;
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let particles: TileParticle[] = [];
    let tileSize = 5;
    const img = new Image();
    img.src = PROFILE.portraitSrc;

    const buildScene = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(480, Math.floor(rect.height));

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      // Focus crop tightly on Mujtaba's head, headphones, and jacket shoulders
      const sx = img.naturalWidth * 0.22;
      const sy = img.naturalHeight * 0.28;
      const sw = img.naturalWidth * 0.56;
      const sh = img.naturalHeight * 0.72;

      const targetHeight = w < 640 ? Math.min(h * 0.74, 610) : Math.min(h * 0.9, 800);
      const scale = targetHeight / sh;
      const drawW = sw * scale;
      const drawH = sh * scale;
      const drawX = (w - drawW) / 2;
      const drawY = w < 640 ? h - drawH - 28 : h - drawH + 14;

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      offCtx.drawImage(img, sx, sy, sw, sh, drawX, drawY, drawW, drawH);

      // Head-and-shoulders silhouette fade (narrower around head, wider at shoulders — no circular rim)
      const imgData = offCtx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const cx = w * 0.5;
      const cy = drawY + drawH * 0.56;

      tileSize = w < 640 ? 4 : 5;
      particles = [];

      for (let y = 0; y < h; y += tileSize) {
        for (let x = 0; x < w; x += tileSize) {
          const px = Math.min(w - 1, Math.floor(x + tileSize / 2));
          const py = Math.min(h - 1, Math.floor(y + tileSize / 2));
          const idx = (py * w + px) * 4;
          const origA = data[idx + 3];
          if (origA < 20) continue;

          const relY = Math.max(0, Math.min(1, (py - drawY) / drawH));
          // Taper horizontal radius: narrower near crown of head, wider across shoulders
          const shoulderBlend = Math.min(1, Math.max(0, (relY - 0.12) / 0.55));
          const rx = drawW * (0.21 + shoulderBlend * 0.21);
          const ry = drawH * 0.48;

          const nx = (px - cx) / rx;
          const ny = (py - cy) / ry;
          const dist = Math.sqrt(nx * nx + ny * ny);

          let mask = 1;
          if (dist > 0.52) {
            const t = Math.min(1, (dist - 0.52) / 0.48);
            mask = (1 - t) * (1 - t);
          }

          if (relY < 0.16) {
            mask *= Math.max(0, relY / 0.16);
          }
          if (py > h - 48) {
            mask *= Math.max(0, (h - py) / 48);
          }

          if (mask < 0.04) continue;

          let r = data[idx];
          let g = data[idx + 1];
          let b = data[idx + 2];

          // Smoothly darken outer rooftop sky/background pixels into black while keeping face & headphones vivid
          if (dist > 0.52) {
            const dim = Math.max(0.12, 1 - (dist - 0.52) * 1.6);
            r = Math.round(r * dim);
            g = Math.round(g * dim);
            b = Math.round(b * dim);
          }

          particles.push({
            x,
            y,
            ox: x,
            oy: y,
            vx: 0,
            vy: 0,
            r,
            g,
            b,
            a: (origA / 255) * mask,
          });
        }
      }
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const radius = 92;
      const radiusSq = radius * radius;
      const gap = 1;
      const size = Math.max(2, tileSize - gap);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const distSq = dx * dx + dy * dy;

        if (distSq < radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = ((radius - dist) / radius) * 5.2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx += (p.ox - p.x) * 0.14;
        p.vy += (p.oy - p.y) * 0.14;
        p.vx *= 0.76;
        p.vy *= 0.76;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.a.toFixed(2)})`;
        ctx.fillRect(p.x, p.y, size, size);
      }

      animId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    img.onload = () => buildScene();
    if (img.complete) buildScene();

    const onResize = () => buildScene();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section id="home" className="ref-hero" aria-label="Hero">
      <div className="ref-hero-overlay" aria-hidden="true" />

      <canvas
        ref={canvasRef}
        className="ref-hero-canvas"
        role="img"
        aria-label={PROFILE.portraitAlt}
      />

      <div className="ref-hero-content">
        <h1 className="ref-hero-wordmark">
          <span className="ref-hero-split-left metallic-text">PORT</span>
          <span className="ref-hero-split-right metallic-text">FOLIO</span>
        </h1>

        <div className="ref-hero-bottom-bar">
          <p className="ref-hero-subtitle">
            <strong>{PROFILE.rolePrefix}</strong> <em>{PROFILE.roleSuffix}</em>
          </p>

          <div className="ref-hero-ctas">
            <a
              href="#project"
              className="ref-circle-btn"
              aria-label="Scroll to projects"
              title="View Projects"
            >
              <ArrowDownLeft size={16} aria-hidden="true" />
            </a>

            <a href="#contact" className="ref-pill-outline">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
