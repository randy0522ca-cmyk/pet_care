"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 打小飞机 — a compact vertical-scrolling shoot-'em-up.
 * Move with ← → / A D / mouse-drag / touch-drag, ship auto-fires upward.
 * Shoot down waves of small enemy planes, dodge collisions, survive as long as possible.
 */

const GAME_W = 420;
const GAME_H = 640;
const HIGH_SCORE_KEY = "shoot-small-planes-high-score";

type GameState = "ready" | "playing" | "gameover";

interface Bullet {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
}

interface Enemy {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  hp: number;
  maxHp: number;
  wobble: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  tint: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Star {
  x: number;
  y: number;
  speed: number;
  size: number;
}

export function ShootingGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [state, setState] = useState<GameState>("ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [highScore, setHighScore] = useState(0);
  const stateRef = useRef<GameState>("ready");
  const startGameRef = useRef<() => void>(() => {});

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(HIGH_SCORE_KEY) ?? 0);
    if (!Number.isNaN(saved)) setHighScore(saved);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = GAME_W * dpr;
    canvas.height = GAME_H * dpr;
    ctx.scale(dpr, dpr);

    let audioCtx: AudioContext | null = null;
    const beep = (freq: number, dur: number, type: OscillatorType, vol: number) => {
      try {
        audioCtx = audioCtx || new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = vol;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
        osc.stop(audioCtx.currentTime + dur);
      } catch {
        // audio not available; ignore
      }
    };

    const player = {
      x: GAME_W / 2,
      y: GAME_H - 90,
      w: 40,
      h: 46,
      speed: 5.2,
      cooldown: 0,
      invuln: 0
    };

    const keys = new Set<string>();
    let pointerActive = false;
    let pointerTargetX = player.x;

    let bullets: Bullet[] = [];
    let enemies: Enemy[] = [];
    let particles: Particle[] = [];
    const stars: Star[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * GAME_W,
      y: Math.random() * GAME_H,
      speed: 0.6 + Math.random() * 2.2,
      size: Math.random() * 2 + 0.6
    }));

    let localScore = 0;
    let localLives = 3;
    let spawnTimer = 0;
    let spawnInterval = 68;
    let elapsed = 0;
    let shakeTime = 0;

    const resetGame = () => {
      player.x = GAME_W / 2;
      player.y = GAME_H - 90;
      player.cooldown = 0;
      player.invuln = 90;
      bullets = [];
      enemies = [];
      particles = [];
      localScore = 0;
      localLives = 3;
      spawnTimer = 0;
      spawnInterval = 68;
      elapsed = 0;
      setScore(0);
      setLives(3);
    };

    const spawnEnemy = () => {
      const tier = Math.random();
      const w = tier < 0.6 ? 30 : tier < 0.88 ? 40 : 52;
      const baseSpeed = 1.3 + Math.random() * 1.4 + Math.min(elapsed / 1400, 2.2);
      const tints = ["#e94b5c", "#f2994a", "#c04ee0", "#5b8def"];
      enemies.push({
        x: 20 + Math.random() * (GAME_W - 40 - w) + w / 2,
        y: -30,
        w,
        h: w * 0.86,
        speed: baseSpeed * (w > 44 ? 0.72 : 1),
        hp: w > 44 ? 3 : w > 32 ? 1 : 1,
        maxHp: w > 44 ? 3 : w > 32 ? 1 : 1,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.02 + Math.random() * 0.03,
        wobbleAmp: 18 + Math.random() * 30,
        tint: tints[Math.floor(Math.random() * tints.length)]
      });
    };

    const spawnExplosion = (x: number, y: number, color: string, count = 14) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 26 + Math.random() * 16,
          maxLife: 42,
          color,
          size: 2 + Math.random() * 2.6
        });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.key.toLowerCase());
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
      if (e.key === " " && stateRef.current !== "playing") {
        startGame();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());

    const rectOf = () => canvas.getBoundingClientRect();
    const onPointerDown = (e: PointerEvent) => {
      pointerActive = true;
      const r = rectOf();
      pointerTargetX = ((e.clientX - r.left) / r.width) * GAME_W;
      if (stateRef.current !== "playing") startGame();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pointerActive) return;
      const r = rectOf();
      pointerTargetX = ((e.clientX - r.left) / r.width) * GAME_W;
    };
    const onPointerUp = () => {
      pointerActive = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const startGame = () => {
      resetGame();
      stateRef.current = "playing";
      setState("playing");
    };
    startGameRef.current = startGame;

    let rafId = 0;

    const loop = () => {
      elapsed++;

      // background stars always drift, even on ready/gameover screens
      for (const s of stars) {
        s.y += s.speed;
        if (s.y > GAME_H) {
          s.y = -2;
          s.x = Math.random() * GAME_W;
        }
      }

      if (stateRef.current === "playing") {
        // movement
        const moveLeft = keys.has("arrowleft") || keys.has("a");
        const moveRight = keys.has("arrowright") || keys.has("d");
        if (moveLeft) player.x -= player.speed;
        if (moveRight) player.x += player.speed;
        if (pointerActive) {
          const dx = pointerTargetX - player.x;
          player.x += dx * 0.28;
        }
        player.x = Math.max(player.w / 2 + 4, Math.min(GAME_W - player.w / 2 - 4, player.x));

        if (player.invuln > 0) player.invuln--;

        // auto-fire
        player.cooldown--;
        if (player.cooldown <= 0) {
          bullets.push({ x: player.x - 10, y: player.y - 18, w: 4, h: 12, speed: 8.5 });
          bullets.push({ x: player.x + 10, y: player.y - 18, w: 4, h: 12, speed: 8.5 });
          player.cooldown = 9;
          beep(880, 0.045, "square", 0.03);
        }

        // spawn enemies, ramping difficulty
        spawnInterval = Math.max(22, 68 - elapsed / 40);
        spawnTimer--;
        if (spawnTimer <= 0) {
          spawnEnemy();
          spawnTimer = spawnInterval + Math.random() * 20;
        }

        // update bullets
        bullets = bullets.filter((b) => b.y + b.h > 0);
        for (const b of bullets) b.y -= b.speed;

        // update enemies
        for (const en of enemies) {
          en.wobble += en.wobbleSpeed;
          en.x += Math.sin(en.wobble) * (en.wobbleAmp * 0.02);
          en.y += en.speed;
        }

        // bullet-enemy collisions
        for (const en of enemies) {
          for (const b of bullets) {
            if (b.h <= 0) continue;
            if (
              b.x < en.x + en.w / 2 &&
              b.x + b.w > en.x - en.w / 2 &&
              b.y < en.y + en.h / 2 &&
              b.y + b.h > en.y - en.h / 2
            ) {
              b.h = 0;
              en.hp--;
              spawnExplosion(b.x, b.y, "#ffd166", 4);
            }
          }
        }
        bullets = bullets.filter((b) => b.h > 0);

        // dead enemies -> score + explosion
        const survivors: Enemy[] = [];
        for (const en of enemies) {
          if (en.hp <= 0) {
            localScore += en.maxHp > 1 ? 30 : 10;
            setScore(localScore);
            spawnExplosion(en.x, en.y, en.tint, 20);
            shakeTime = Math.max(shakeTime, 6);
            beep(220, 0.12, "sawtooth", 0.05);
          } else if (en.y - en.h / 2 > GAME_H + 10) {
            // escaped off bottom
          } else {
            survivors.push(en);
          }
        }
        enemies = survivors;

        // enemy-player collisions
        if (player.invuln <= 0) {
          for (const en of enemies) {
            const dx = Math.abs(en.x - player.x);
            const dy = Math.abs(en.y - player.y);
            if (dx < (en.w + player.w) / 2 - 8 && dy < (en.h + player.h) / 2 - 8) {
              en.hp = 0;
              spawnExplosion(player.x, player.y, "#ff5d5d", 24);
              localLives--;
              setLives(localLives);
              player.invuln = 90;
              shakeTime = 16;
              beep(120, 0.25, "sawtooth", 0.08);
              if (localLives <= 0) {
                stateRef.current = "gameover";
                setState("gameover");
                const hs = Math.max(localScore, Number(window.localStorage.getItem(HIGH_SCORE_KEY) ?? 0));
                window.localStorage.setItem(HIGH_SCORE_KEY, String(hs));
                setHighScore(hs);
              }
              break;
            }
          }
          enemies = enemies.filter((en) => en.hp > 0);
        }
      }

      // particles always update
      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.life--;
      }
      if (shakeTime > 0) shakeTime--;

      // ---- render ----
      ctx.save();
      const shakeX = shakeTime > 0 ? (Math.random() - 0.5) * shakeTime * 0.6 : 0;
      const shakeY = shakeTime > 0 ? (Math.random() - 0.5) * shakeTime * 0.6 : 0;
      ctx.translate(shakeX, shakeY);

      const sky = ctx.createLinearGradient(0, 0, 0, GAME_H);
      sky.addColorStop(0, "#0b1d3a");
      sky.addColorStop(0.6, "#123259");
      sky.addColorStop(1, "#1c4a73");
      ctx.fillStyle = sky;
      ctx.fillRect(-10, -10, GAME_W + 20, GAME_H + 20);

      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (const s of stars) {
        ctx.globalAlpha = 0.4 + s.size / 3;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }
      ctx.globalAlpha = 1;

      if (stateRef.current === "playing" || stateRef.current === "gameover") {
        // bullets
        ctx.fillStyle = "#ffe66d";
        for (const b of bullets) {
          ctx.fillRect(b.x - b.w / 2, b.y, b.w, b.h);
        }

        // enemies (small planes)
        for (const en of enemies) {
          ctx.save();
          ctx.translate(en.x, en.y);
          ctx.rotate(Math.PI);
          drawPlane(ctx, en.w, en.h, en.tint);
          ctx.restore();
          if (en.maxHp > 1) {
            const pct = en.hp / en.maxHp;
            ctx.fillStyle = "rgba(0,0,0,0.4)";
            ctx.fillRect(en.x - en.w / 2, en.y - en.h / 2 - 8, en.w, 3);
            ctx.fillStyle = "#7CFC00";
            ctx.fillRect(en.x - en.w / 2, en.y - en.h / 2 - 8, en.w * pct, 3);
          }
        }

        // player
        if (stateRef.current === "playing" && !(player.invuln > 0 && Math.floor(player.invuln / 4) % 2 === 0)) {
          ctx.save();
          ctx.translate(player.x, player.y);
          drawPlane(ctx, player.w, player.h, "#4fd1c5");
          ctx.restore();
        }
      }

      // particles
      for (const p of particles) {
        ctx.globalAlpha = Math.max(p.life / p.maxLife, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (audioCtx) audioCtx.close().catch(() => {});
    };
  }, []);

  const handleStart = () => {
    startGameRef.current();
    canvasRef.current?.focus();
  };

  return (
    <div className="game-wrap">
      <div className="game-hud">
        <span>得分 {score}</span>
        <span>最高分 {highScore}</span>
        <span>生命 {"✈".repeat(Math.max(lives, 0))}</span>
      </div>
      <div className="game-stage">
        <canvas
          ref={canvasRef}
          width={GAME_W}
          height={GAME_H}
          style={{ width: "100%", maxWidth: GAME_W, height: "auto", aspectRatio: `${GAME_W}/${GAME_H}` }}
          tabIndex={0}
        />
        {state !== "playing" && (
          <div className="game-overlay">
            {state === "ready" && (
              <>
                <h2>打小飞机</h2>
                <p>方向键 / AD / 拖动鼠标或手指移动战机，自动开火，击落敌机得分！</p>
                <button onClick={handleStart}>开始游戏</button>
              </>
            )}
            {state === "gameover" && (
              <>
                <h2>游戏结束</h2>
                <p>
                  本局得分 {score} · 最高分 {highScore}
                </p>
                <button onClick={handleStart}>再来一局</button>
              </>
            )}
          </div>
        )}
      </div>
      <p className="game-hint">操作提示：← → 或 A D 移动，也可在画面上拖动手指 / 鼠标控制战机，战机会自动发射子弹。</p>
    </div>
  );
}

function drawPlane(ctx: CanvasRenderingContext2D, w: number, h: number, color: string) {
  const halfW = w / 2;
  const halfH = h / 2;
  ctx.beginPath();
  ctx.moveTo(0, -halfH);
  ctx.lineTo(halfW * 0.32, halfH * 0.15);
  ctx.lineTo(halfW, halfH * 0.75);
  ctx.lineTo(halfW * 0.22, halfH * 0.5);
  ctx.lineTo(halfW * 0.16, halfH);
  ctx.lineTo(-halfW * 0.16, halfH);
  ctx.lineTo(-halfW * 0.22, halfH * 0.5);
  ctx.lineTo(-halfW, halfH * 0.75);
  ctx.lineTo(-halfW * 0.32, halfH * 0.15);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, -halfH * 0.15, halfW * 0.22, halfH * 0.3, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fill();
}
