import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import type { ControlScheme, StageRunSummary, WorldRealm } from '../game/types';
import { GoldCoinIcon, HeartVitalityIcon, TurquoiseCrystalIcon } from './GameIcons';

interface AdventureStageCanvasProps {
  world: WorldRealm;
  controlScheme: ControlScheme;
  onJumpSfx: () => void;
  onCoinSfx: () => void;
  onCompleteStage: (summary: StageRunSummary) => void;
  onExit: () => void;
}

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Pickup {
  x: number;
  y: number;
  kind: 'coin' | 'gem';
  collected: boolean;
}

interface Enemy {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  vx: number;
  alive: boolean;
}

export function AdventureStageCanvas({
  world,
  controlScheme,
  onJumpSfx,
  onCoinSfx,
  onCompleteStage,
  onExit,
}: AdventureStageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean; jumpPressed: boolean }>({
    left: false,
    right: false,
    jumpPressed: false,
  });

  const [paused, setPaused] = useState(false);
  const [outcome, setOutcome] = useState<'playing' | 'victory' | 'defeat'>('playing');
  const [hud, setHud] = useState({ hp: 3, coins: 0, gems: 0, enemies: 0 });
  const [runKey, setRunKey] = useState(0);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const outcomeRef = useRef(outcome);
  outcomeRef.current = outcome;

  useEffect(() => {
    document.body.dataset.state = outcome === 'playing' ? (paused ? 'paused' : 'playing') : 'gameover';
    return () => {
      document.body.dataset.state = 'menu';
    };
  }, [paused, outcome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
      }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        if (!e.repeat) keysRef.current.jumpPressed = true;
      }
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (outcomeRef.current === 'playing') {
          setPaused((prev) => !prev);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };

    const onBlur = () => {
      keysRef.current.left = false;
      keysRef.current.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const worldWidth = 1080;
    const worldHeight = 460;

    const platforms: Platform[] = [
      { x: 0, y: 390, w: 340, h: 90 },
      { x: 390, y: 350, w: 170, h: 24 },
      { x: 610, y: 310, w: 190, h: 24 },
      { x: 850, y: 370, w: 230, h: 110 },
      { x: 220, y: 265, w: 130, h: 20 },
      { x: 470, y: 215, w: 150, h: 20 },
    ];

    const pickups: Pickup[] = [
      { x: 160, y: 350, kind: 'coin', collected: false },
      { x: 250, y: 230, kind: 'gem', collected: false },
      { x: 435, y: 310, kind: 'coin', collected: false },
      { x: 495, y: 310, kind: 'coin', collected: false },
      { x: 540, y: 175, kind: 'gem', collected: false },
      { x: 670, y: 270, kind: 'coin', collected: false },
      { x: 740, y: 270, kind: 'coin', collected: false },
      { x: 910, y: 330, kind: 'gem', collected: false },
    ];

    const enemies: Enemy[] = [
      { x: 440, y: 326, minX: 400, maxX: 540, vx: 65, alive: true },
      { x: 660, y: 286, minX: 620, maxX: 780, vx: -72, alive: true },
    ];

    const player = {
      x: 56,
      y: 330,
      w: 28,
      h: 40,
      vx: 0,
      vy: 0,
      onGround: false,
      coyoteTimer: 0,
      jumpBuffer: 0,
      invuln: 0,
      hp: 3,
      coins: 0,
      gems: 0,
      enemiesDefeated: 0,
    };

    const shrine = { x: 985, y: 306, w: 42, h: 64 };

    setHud({ hp: 3, coins: 0, gems: 0, enemies: 0 });
    setOutcome('playing');
    setPaused(false);

    let rafId = 0;
    let lastTs = performance.now();

    const loop = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      const viewW = canvas.clientWidth || 380;
      const viewH = canvas.clientHeight || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(viewW * dpr) || canvas.height !== Math.floor(viewH * dpr)) {
        canvas.width = Math.max(1, Math.floor(viewW * dpr));
        canvas.height = Math.max(1, Math.floor(viewH * dpr));
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pausedRef.current && outcomeRef.current === 'playing') {
        // Horizontal input
        const moveDir =
          (keysRef.current.right ? 1 : 0) - (keysRef.current.left ? 1 : 0);
        player.vx = moveDir * 225;

        if (keysRef.current.jumpPressed) {
          player.jumpBuffer = 0.12;
          keysRef.current.jumpPressed = false;
        } else {
          player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
        }

        if (player.onGround) {
          player.coyoteTimer = 0.1;
        } else {
          player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
        }

        if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
          player.vy = -440;
          player.onGround = false;
          player.coyoteTimer = 0;
          player.jumpBuffer = 0;
          onJumpSfx();
        }

        player.vy += 980 * dt;
        player.x = Math.max(0, Math.min(worldWidth - player.w, player.x + player.vx * dt));
        player.y += player.vy * dt;
        player.invuln = Math.max(0, player.invuln - dt);

        // Platform collisions
        player.onGround = false;
        for (const p of platforms) {
          if (
            player.x + player.w > p.x &&
            player.x < p.x + p.w &&
            player.vy >= 0 &&
            player.y + player.h >= p.y &&
            player.y + player.h - player.vy * dt <= p.y + 10
          ) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.onGround = true;
          }
        }

        // Fall pit recovery
        if (player.y > worldHeight + 40) {
          player.hp -= 1;
          player.x = 56;
          player.y = 310;
          player.vy = 0;
          player.invuln = 1.0;
          setHud({
            hp: Math.max(0, player.hp),
            coins: player.coins,
            gems: player.gems,
            enemies: player.enemiesDefeated,
          });
          if (player.hp <= 0) {
            outcomeRef.current = 'defeat';
            setOutcome('defeat');
          }
        }

        // Pickups
        for (const item of pickups) {
          if (item.collected) continue;
          const dx = player.x + player.w / 2 - item.x;
          const dy = player.y + player.h / 2 - item.y;
          if (dx * dx + dy * dy < 28 * 28) {
            item.collected = true;
            if (item.kind === 'coin') player.coins += 10;
            else player.gems += 1;
            onCoinSfx();
            setHud({
              hp: player.hp,
              coins: player.coins,
              gems: player.gems,
              enemies: player.enemiesDefeated,
            });
          }
        }

        // Enemies
        for (const en of enemies) {
          if (!en.alive) continue;
          en.x += en.vx * dt;
          if (en.x < en.minX || en.x > en.maxX) en.vx *= -1;

          const hitX = player.x + player.w > en.x - 14 && player.x < en.x + 14;
          const hitY = player.y + player.h > en.y - 14 && player.y < en.y + 14;
          if (hitX && hitY) {
            if (player.vy > 60 && player.y + player.h < en.y + 10) {
              en.alive = false;
              player.vy = -310;
              player.enemiesDefeated += 1;
              onCoinSfx();
              setHud({
                hp: player.hp,
                coins: player.coins,
                gems: player.gems,
                enemies: player.enemiesDefeated,
              });
            } else if (player.invuln <= 0) {
              player.hp -= 1;
              player.invuln = 1.1;
              player.vy = -220;
              setHud({
                hp: Math.max(0, player.hp),
                coins: player.coins,
                gems: player.gems,
                enemies: player.enemiesDefeated,
              });
              if (player.hp <= 0) {
                outcomeRef.current = 'defeat';
                setOutcome('defeat');
              }
            }
          }
        }

        // Goal Shrine
        if (
          player.x + player.w > shrine.x &&
          player.x < shrine.x + shrine.w &&
          player.y + player.h > shrine.y
        ) {
          outcomeRef.current = 'victory';
          setOutcome('victory');
        }
      }

      // Render world
      const bgGrad = ctx.createLinearGradient(0, 0, 0, viewH);
      bgGrad.addColorStop(0, '#071712');
      bgGrad.addColorStop(0.55, world.secondaryColor);
      bgGrad.addColorStop(1, '#081410');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, viewW, viewH);

      const scale = viewH / worldHeight;
      const camX = Math.max(
        0,
        Math.min(worldWidth - viewW / scale, player.x - viewW / (2 * scale) + 14)
      );

      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-camX, 0);

      // Distant parallax hills & canopy silhouettes
      ctx.fillStyle = 'rgba(13, 36, 28, 0.55)';
      for (let i = 0; i < 6; i += 1) {
        ctx.beginPath();
        ctx.moveTo(i * 220 - 40, worldHeight);
        ctx.quadraticCurveTo(i * 220 + 70, 210 + (i % 2) * 35, i * 220 + 200, worldHeight);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(245, 211, 122, 0.08)';
      for (let i = 0; i < 14; i += 1) {
        const fx = (i * 93 + ts * 0.015) % worldWidth;
        const fy = 120 + (i * 57) % 210 + Math.sin(ts * 0.003 + i) * 8;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mossy Timber & Stone Platforms
      for (const p of platforms) {
        ctx.fillStyle = '#2B1D14';
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();

        ctx.fillStyle = world.accentColor;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, 8, [6, 6, 2, 2]);
        ctx.fill();

        ctx.strokeStyle = '#8B651D';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.stroke();
      }

      // Exit Shrine Portal Arch
      ctx.fillStyle = '#3A261A';
      ctx.beginPath();
      ctx.roundRect(shrine.x, shrine.y, shrine.w, shrine.h, [21, 21, 3, 3]);
      ctx.fill();
      ctx.strokeStyle = '#F5D37A';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = world.accentColor;
      ctx.globalAlpha = 0.72 + 0.25 * Math.sin(ts * 0.006);
      ctx.beginPath();
      ctx.ellipse(shrine.x + shrine.w / 2, shrine.y + 34, 12, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Pickups
      for (const item of pickups) {
        if (item.collected) continue;
        const bob = Math.sin(ts * 0.005 + item.x) * 4;
        if (item.kind === 'coin') {
          ctx.fillStyle = '#F5D37A';
          ctx.beginPath();
          ctx.arc(item.x, item.y + bob, 9.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#8B651D';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#FFF7D6';
          ctx.beginPath();
          ctx.arc(item.x - 2.5, item.y - 2.5 + bob, 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#2DD4BF';
          ctx.beginPath();
          ctx.moveTo(item.x, item.y - 12 + bob);
          ctx.lineTo(item.x + 9, item.y + bob);
          ctx.lineTo(item.x, item.y + 12 + bob);
          ctx.lineTo(item.x - 9, item.y + bob);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#CCFBF1';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Enemies (Bouncing Forest/Realm Slimes)
      for (const en of enemies) {
        if (!en.alive) continue;
        const squash = Math.sin(ts * 0.009 + en.x) * 1.5;
        ctx.fillStyle = '#B91C1C';
        ctx.beginPath();
        ctx.ellipse(en.x, en.y + 6 + squash * 0.4, 15 - squash * 0.5, 11 + squash * 0.5, 0, Math.PI, 0);
        ctx.lineTo(en.x + 15, en.y + 14);
        ctx.lineTo(en.x - 15, en.y + 14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FCA5A5';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(en.x - 6, en.y + 1, 4, 4);
        ctx.fillRect(en.x + 2, en.y + 1, 4, 4);
      }

      // Player Hero (Hooded Forest Ranger with Cape & Crystal Blade)
      if (player.invuln <= 0 || Math.floor(ts / 80) % 2 === 0) {
        const px = player.x;
        const py = player.y;
        const facing = player.vx < -5 ? -1 : 1;

        // Flowing emerald cape
        ctx.fillStyle = '#15382B';
        ctx.beginPath();
        ctx.moveTo(px + 14, py + 12);
        ctx.lineTo(px + 14 - facing * 15, py + 34);
        ctx.lineTo(px + 14 - facing * 4, py + 38);
        ctx.closePath();
        ctx.fill();

        // Tunic & gold belt
        ctx.fillStyle = '#1E4D3B';
        ctx.beginPath();
        ctx.roundRect(px + 4, py + 14, 20, 22, 4);
        ctx.fill();
        ctx.fillStyle = '#D4A843';
        ctx.fillRect(px + 4, py + 25, 20, 4);

        // Boots
        ctx.fillStyle = '#593C29';
        ctx.fillRect(px + 5, py + 34, 7, 6);
        ctx.fillRect(px + 16, py + 34, 7, 6);

        // Head & Hood
        ctx.fillStyle = '#F3D2B3';
        ctx.beginPath();
        ctx.arc(px + 14, py + 9, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E4D3B';
        ctx.beginPath();
        ctx.arc(px + 14, py + 8, 8.5, Math.PI * 0.9, Math.PI * 2.1);
        ctx.fill();

        // Turquoise crystal blade
        ctx.strokeStyle = '#2DD4BF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px + 14 + facing * 8, py + 23);
        ctx.lineTo(px + 14 + facing * 19, py + 14);
        ctx.stroke();
      }

      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [world, runKey, onJumpSfx, onCoinSfx]);

  const finishWithSummary = (cleared: boolean) => {
    onCompleteStage({
      worldId: world.id,
      worldTitle: world.title,
      coinsCollected: hud.coins + (cleared ? 60 : 10),
      gemsCollected: hud.gems,
      enemiesDefeated: hud.enemies,
      cleared,
      xpEarned: cleared ? 160 : 40,
    });
  };

  const leftHanded = controlScheme === 'Left-Handed';

  return (
    <section
      aria-label={`Playing ${world.title}`}
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#071712]"
    >
      {/* Top In-Stage HUD */}
      <div className="z-20 flex items-center justify-between border-b border-[#8B651D]/70 bg-[#0D241C]/95 px-3 py-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label={`Hearts: ${hud.hp} of 3`}>
            {[1, 2, 3].map((idx) => (
              <HeartVitalityIcon
                key={idx}
                className={`h-4.5 w-4.5 transition-opacity ${
                  idx <= hud.hp ? 'opacity-100' : 'opacity-25'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#F5D37A] tabular-nums">
            <GoldCoinIcon className="h-4 w-4" />
            <span>{hud.coins}</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#99F6E4] tabular-nums">
            <TurquoiseCrystalIcon className="h-4 w-4" />
            <span>{hud.gems}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume stage' : 'Pause stage'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B651D] bg-[#241710] text-[#F5D37A]"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onExit}
            aria-label="Return to Menu"
            className="flex h-9 items-center gap-1 rounded-lg border border-[#8B651D] bg-[#241710] px-2.5 text-xs font-bold text-[#F5ECD7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Realm Banner */}
      <div className="z-10 bg-[#081410]/80 px-3 py-1 text-center text-[11px] font-semibold text-[#99F6E4]">
        {world.title} · {world.stages[0]} — Reach the glowing Shrine Portal!
      </div>

      {/* Playable 2D Canvas */}
      <div className="relative flex-1">
        <canvas
          ref={canvasRef}
          data-testid="adventure-stage-canvas"
          className="block h-full w-full"
        />

        {/* Pause / Victory / Defeat Modal */}
        {(paused || outcome !== 'playing') && (
          <div
            role="dialog"
            aria-modal="true"
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 p-4"
          >
            <div className="pq-wood-panel w-full max-w-[300px] rounded-2xl p-5 text-center">
              <h2 className="font-display text-xl font-extrabold text-[#F5D37A]">
                {outcome === 'victory'
                  ? 'Realm Stage Cleared!'
                  : outcome === 'defeat'
                  ? 'Out of Vitality'
                  : 'Expedition Paused'}
              </h2>
              <p className="mt-1 text-xs text-[#E5D5B5]">
                {outcome === 'victory'
                  ? `Collected ${hud.coins} coins & ${hud.gems} crystals.`
                  : 'Rest at camp or try the run again.'}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {outcome === 'playing' && (
                  <button
                    type="button"
                    onClick={() => setPaused(false)}
                    className="pq-gold-button min-h-[44px] rounded-xl font-display text-sm font-extrabold uppercase"
                  >
                    Resume
                  </button>
                )}

                {outcome === 'victory' && (
                  <button
                    type="button"
                    onClick={() => finishWithSummary(true)}
                    className="pq-gold-button min-h-[44px] rounded-xl font-display text-sm font-extrabold uppercase"
                  >
                    Claim & Continue
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  className="pq-emerald-button flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-bold uppercase"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay Stage</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    outcome === 'defeat' ? finishWithSummary(false) : onExit()
                  }
                  className="min-h-[40px] rounded-xl border border-[#8B651D]/60 bg-[#18100B] text-xs font-bold text-[#E5D5B5]"
                >
                  Return to Map
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Touch Controls Strip */}
      <div
        className={`z-20 flex items-center justify-between border-t border-[#8B651D]/70 bg-[#1B120C] px-4 py-2.5 ${
          leftHanded ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Move Left"
            onPointerDown={() => {
              keysRef.current.left = true;
            }}
            onPointerUp={() => {
              keysRef.current.left = false;
            }}
            onPointerLeave={() => {
              keysRef.current.left = false;
            }}
            className="pq-emerald-button flex h-12 w-14 items-center justify-center rounded-xl"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Move Right"
            onPointerDown={() => {
              keysRef.current.right = true;
            }}
            onPointerUp={() => {
              keysRef.current.right = false;
            }}
            onPointerLeave={() => {
              keysRef.current.right = false;
            }}
            className="pq-emerald-button flex h-12 w-14 items-center justify-center rounded-xl"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="hidden text-[11px] text-[#CBBBA0] sm:block">
          A/D Move · Space Jump
        </div>

        <button
          type="button"
          aria-label="Jump"
          onPointerDown={() => {
            keysRef.current.jumpPressed = true;
          }}
          className="pq-gold-button flex h-12 w-20 items-center justify-center gap-1 rounded-xl font-display text-xs font-extrabold uppercase"
        >
          <ArrowUp className="h-4.5 w-4.5" />
          <span>Jump</span>
        </button>
      </div>
    </section>
  );
}
