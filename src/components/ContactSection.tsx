import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float t = u_time * 0.12;

  // Swirling vortex warp + multi-layer domain warping for fluid smoke ribbons
  float r = length(uv);
  float angle = 0.45 * sin(t * 0.7 + r * 1.4);
  mat2 swirl = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  vec2 p = swirl * (uv * 1.55);

  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0) + vec2(t * 0.65, -t * 0.45)),
    fbm(p + vec2(5.2, 1.3) + vec2(-t * 0.5, t * 0.55))
  );

  vec2 w = vec2(
    fbm(p + 3.6 * q + vec2(1.7, 9.2) + 0.35 * t),
    fbm(p + 3.6 * q + vec2(8.3, 2.8) - 0.3 * t)
  );

  float f = fbm(p + 3.4 * w);

  // Subtle ribbon crests matching dark monochrome fluid smoke
  float ribbon = 1.0 - abs(f * 2.0 - 1.0);
  ribbon = pow(smoothstep(0.18, 0.96, ribbon), 2.1);
  float wisp = smoothstep(0.32, 0.85, f) * 0.55 + ribbon * 0.65;

  vec3 base = vec3(0.02, 0.02, 0.022);
  vec3 smoke = vec3(0.24, 0.245, 0.26);
  vec3 col = mix(base, smoke, clamp(wisp * 0.82, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Scroll-triggered entrance for Contact heading, copy, CTAs, and staggered glass rows
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Viewport-fixed swirling fluid/smoke shader clipped to #contact
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });

    if (!gl) {
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    const resLoc = gl.getUniformLocation(program, 'u_res');
    const timeLoc = gl.getUniformLocation(program, 'u_time');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(320, Math.floor(window.innerWidth * dpr));
      const h = Math.max(480, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`ref-contact ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="contact-heading"
    >
      <canvas ref={canvasRef} className="ref-contact-canvas" aria-hidden="true" />
      <div className="ref-contact-bg" aria-hidden="true" />
      <div className="ref-contact-scrim" aria-hidden="true" />

      <div className="ref-contact-main">
        <div className="ref-contact-grid">
          <div className="ref-contact-left">
            <span className="ref-status-pill ref-reveal-item" style={{ ['--d' as string]: '0ms' }}>
              <span className="ref-emerald-wrap" aria-hidden="true">
                <span className="ref-emerald-halo" />
                <span className="ref-emerald-dot" />
              </span>
              AVAILABLE FOR INTERNSHIPS
            </span>

            <h2 id="contact-heading" className="ref-contact-title">
              <span className="ref-line-mask">
                <span className="ref-line-inner metallic-text">Get in touch</span>
              </span>
            </h2>

            <p className="ref-contact-copy ref-reveal-item" style={{ ['--d' as string]: '140ms' }}>
              Open for AI/ML, Python, data-pipeline, and full-stack web internship opportunities and
              collaborations — email or LinkedIn gets the fastest reply.
            </p>

            <div className="ref-project-btns ref-reveal-item" style={{ ['--d' as string]: '220ms' }}>
              <a href={`mailto:${PROFILE.email}`} className="ref-pill-accent">
                <Mail size={16} aria-hidden="true" />
                Send an email
              </a>

              <button
                type="button"
                className={`ref-pill-outline ${copied ? 'is-copied' : ''}`}
                onClick={handleCopy}
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>

          <div className="ref-contact-panel-wrap">
            <div className="ref-contact-card">
              <a href={`mailto:${PROFILE.email}`} className="ref-contact-row ref-contact-row--link">
                <div className="ref-row-inner" style={{ ['--d' as string]: '100ms' }}>
                  <span className="ref-contact-label">EMAIL</span>
                  <span className="ref-contact-value">{PROFILE.email}</span>
                </div>
                <ArrowUpRight className="ref-row-arrow" size={18} aria-hidden="true" />
              </a>

              <a href={PROFILE.phoneHref} className="ref-contact-row ref-contact-row--link">
                <div className="ref-row-inner" style={{ ['--d' as string]: '180ms' }}>
                  <span className="ref-contact-label">PHONE</span>
                  <span className="ref-contact-value">{PROFILE.phone}</span>
                </div>
                <ArrowUpRight className="ref-row-arrow" size={18} aria-hidden="true" />
              </a>

              <div className="ref-contact-row">
                <div className="ref-row-inner" style={{ ['--d' as string]: '260ms' }}>
                  <span className="ref-contact-label">BASED IN</span>
                  <span className="ref-contact-value">{PROFILE.location}</span>
                </div>
              </div>

              <div className="ref-contact-row">
                <div className="ref-row-inner" style={{ ['--d' as string]: '340ms' }}>
                  <span className="ref-contact-label">ELSEWHERE</span>
                  <div className="ref-icon-circles">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-icon-circle"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-icon-circle"
                      aria-label="GitHub"
                    >
                      <Github size={18} aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="ref-icon-circle"
                      aria-label="Email"
                    >
                      <Mail size={18} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="ref-footer">
        <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>

        <nav className="ref-footer-nav" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#service">Skills</a>
          <a href="#project">Projects</a>
          <span className="ref-footer-sep" aria-hidden="true" />
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </section>
  );
}
