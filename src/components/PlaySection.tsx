import { useEffect, useRef, useState } from 'react';

const LETTERS: Record<string, string[]> = {
  H: ['1001', '1001', '1111', '1001', '1001'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  L: ['1000', '1000', '1000', '1000', '1111'],
  O: ['1111', '1001', '1001', '1001', '1111'],
  W: ['10001', '10001', '10101', '11011', '10001'],
  R: ['1110', '1001', '1110', '1010', '1001'],
  D: ['1110', '1001', '1001', '1001', '1110'],
};

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
}

export function PlaySection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let bricks: Brick[] = [];
    let paddleX = 0;
    let paddleW = 92;
    const paddleH = 8;
    let ballX = 0;
    let ballY = 0;
    let vx = 3.6;
    let vy = -3.6;
    let lives = 3;

    const layoutBricks = (w: number, h: number) => {
      bricks = [];
      const rows = ['HELLO', 'WORLD'];
      const cell = Math.max(6, Math.floor(Math.min(w / 44, h / 26)));
      const gap = Math.max(2, Math.floor(cell * 0.28));

      rows.forEach((word, wordIdx) => {
        const letterMatrices = word.split('').map((ch) => LETTERS[ch]);
        const totalCols = letterMatrices.reduce((acc, m) => acc + m[0].length, 0) + (word.length - 1) * 2;
        const wordWidth = totalCols * (cell + gap);
        let startX = (w - wordWidth) / 2;
        const startY = h * (wordIdx === 0 ? 0.17 : 0.44);

        letterMatrices.forEach((matrix) => {
          for (let r = 0; r < matrix.length; r++) {
            for (let c = 0; c < matrix[r].length; c++) {
              if (matrix[r][c] === '1') {
                bricks.push({
                  x: startX + c * (cell + gap),
                  y: startY + r * (cell + gap),
                  w: cell,
                  h: cell,
                  alive: true,
                });
              }
            }
          }
          startX += (matrix[0].length + 2) * (cell + gap);
        });
      });

      paddleW = Math.max(72, Math.min(120, w * 0.14));
      paddleX = (w - paddleW) / 2;
      ballX = w / 2;
      ballY = h - 42;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layoutBricks(rect.width, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      if (!playing) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      paddleX = Math.max(8, Math.min(rect.width - paddleW - 8, x - paddleW / 2));
    };

    canvas.addEventListener('pointermove', onPointerMove);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      // Bricks
      ctx.fillStyle = '#e8e4dc';
      for (const b of bricks) {
        if (b.alive) {
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }
      }

      if (playing) {
        // Lives top-right
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(w - 22 - i * 16, 22, 4, 0, Math.PI * 2);
          ctx.fillStyle = i < lives ? '#e8e4dc' : 'rgba(255,255,255,0.18)';
          ctx.fill();
        }

        // Paddle
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(paddleX, h - 22, paddleW, paddleH);

        // Ball
        ballX += vx;
        ballY += vy;

        if (ballX <= 5 || ballX >= w - 5) vx = -vx;
        if (ballY <= 5) vy = -vy;

        if (
          ballY >= h - 26 &&
          ballY <= h - 14 &&
          ballX >= paddleX &&
          ballX <= paddleX + paddleW &&
          vy > 0
        ) {
          vy = -vy;
        }

        if (ballY > h + 10) {
          lives -= 1;
          if (lives <= 0) {
            setPlaying(false);
            layoutBricks(w, h);
          } else {
            ballX = w / 2;
            ballY = h - 42;
            vy = -Math.abs(vy);
          }
        }

        for (const b of bricks) {
          if (b.alive && ballX >= b.x && ballX <= b.x + b.w && ballY >= b.y && ballY <= b.y + b.h) {
            b.alive = false;
            vy = -vy;
            break;
          }
        }

        ctx.beginPath();
        ctx.arc(ballX, ballY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#e8e4dc';
        ctx.fill();

        if (bricks.every((b) => !b.alive)) {
          layoutBricks(w, h);
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
    };
  }, [playing]);

  return (
    <section id="play" className="ref-play" aria-label="Interactive brick breaker">
      <div className="ref-play-inner">
        <span className="ref-play-caption">Break it if you can. Still ships.</span>

        <div className="ref-play-box">
          <canvas ref={canvasRef} className="ref-play-canvas" />

          <button
            type="button"
            className="ref-play-btn"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? 'RESET' : 'PLAY'}
          </button>
        </div>
      </div>
    </section>
  );
}
