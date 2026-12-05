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
    let tileSize = 4;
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

      // Measure where the bottom PORTFOLIO typography starts so the entire face (forehead -> chin)
      // sits cleanly ABOVE the wordmark across mobile, tablet, laptop, and desktop viewports.
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const wordmarkEl = canvas.parentElement?.querySelector('.ref-hero-content') as HTMLElement | null;
      const contentTop = wordmarkEl
        ? wordmarkEl.getBoundingClientRect().top - canvas.getBoundingClientRect().top
        : h * (isMobile ? 0.72 : 0.62);

      // Generous balanced crop preserving full head, both headphones, chin, and upper shoulders
      const sx = img.naturalWidth * (isMobile ? 0.14 : 0.18);
      const sy = img.naturalHeight * 0.24;
      const sw = img.naturalWidth * (isMobile ? 0.72 : 0.64);
      const sh = img.naturalHeight * 0.76;

      // In this crop, top of hair is ~9% down and bottom of chin is ~76% down.
      // Fit the portrait cleanly in the safe zone between navbar (~76px) and contentTop.
      const navSafeTop = isMobile ? 76 : 82;
      const safeSpan = Math.max(260, contentTop - navSafeTop);
      const targetHeight = isMobile
        ? Math.min(safeSpan * 1.18, 490)
        : isTablet
          ? Math.min(safeSpan * 1.16, 600)
          : Math.min(safeSpan * 1.2, 620);

      const scale = targetHeight / sh;
      const drawW = sw * scale;
      const drawH = sh * scale;
      const drawX = (w - drawW) / 2;

      // Anchor chin (~76% of drawH) comfortably above contentTop so text never hides the face
      const desiredChinY = contentTop - (isMobile ? 16 : 12);
      const minTopY = navSafeTop - drawH * 0.04;
      const drawY = Math.max(minTopY, desiredChinY - drawH * 0.76);

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      offCtx.drawImage(img, sx, sy, sw, sh, drawX, drawY, drawW, drawH);

      const imgData = offCtx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Center mask on face (shifted slightly left to match portrait subject center ~49% of crop)
      const cx = drawX + drawW * 0.48;
      const cy = drawY + drawH * 0.52;

      tileSize = isMobile ? 3.5 : 4.5;
      particles = [];

      for (let y = 0; y < h; y += tileSize) {
        for (let x = 0; x < w; x += tileSize) {
          const px = Math.min(w - 1, Math.floor(x + tileSize / 2));
          const py = Math.min(h - 1, Math.floor(y + tileSize / 2));
          const idx = (py * w + px) * 4;
          const origA = data[idx + 3];
          if (origA < 20) continue;

          const relY = Math.max(0, Math.min(1, (py - drawY) / drawH));
          // Wide enough to preserve full forehead, both ears/headphones, chin, and upper shoulders
          const shoulderBlend = Math.min(1, Math.max(0, (relY - 0.14) / 0.55));
          const rx = drawW * (0.29 + shoulderBlend * 0.18);
          const ry = drawH * 0.49;

          const nx = (px - cx) / rx;
          const ny = (py - cy) / ry;
          const dist = Math.sqrt(nx * nx + ny * ny);

          let mask = 1;
          if (dist > 0.62) {
            const t = Math.min(1, (dist - 0.62) / 0.38);
            mask = (1 - t) * (1 - t);
          }

          if (relY < 0.08) {
            mask *= Math.max(0, relY / 0.08);
          }
          if (py > h - 40) {
            mask *= Math.max(0, (h - py) / 40);
          }

          if (mask < 0.04) continue;

          let r = data[idx];
          let g = data[idx + 1];
          let b = data[idx + 2];

          // Gently brighten the inner face & balance outer background fade without distorting likeness
          if (dist < 0.55) {
            r = Math.min(255, Math.round(r * 1.1));
            g = Math.min(255, Math.round(g * 1.1));
            b = Math.min(255, Math.round(b * 1.1));
          } else {
            const dim = Math.max(0.18, 1 - (dist - 0.55) * 1.45);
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
      // Fine animated grid seam so pixel overlay stays crisp while keeping full facial clarity
      const gap = w < 640 ? 0.65 : 0.85;
      const size = Math.max(1.8, tileSize - gap);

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
