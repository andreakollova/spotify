import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { playlists, Playlist } from './data';

// Each card floats independently with its own drift path
interface FloatingCard {
  pl: Playlist;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  vx: number;
  vy: number;
  vr: number;
  width: number;
  height: number;
}

function getCardSize() {
  const w = window.innerWidth;
  if (w < 500) return { width: 200, height: 240 };
  if (w < 800) return { width: 240, height: 280 };
  return { width: 280, height: 320 };
}

function initCards(): FloatingCard[] {
  const { width, height } = getCardSize();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pad = 40;

  // Position cards in a scattered layout
  // hits, badass, love, bedroom
  const positions = [
    { x: vw * 0.5, y: vh * 0.52 },
    { x: vw * 0.55, y: vh * 0.12 },
    { x: vw * 0.1, y: vh * 0.55 },
    { x: vw * 0.15, y: vh * 0.18 },
  ];

  return playlists.map((pl, i) => {
    const pos = positions[i] || { x: vw * 0.3, y: vh * 0.3 };
    return {
      pl,
      x: Math.max(pad, Math.min(pos.x, vw - width - pad)),
      y: Math.max(pad, Math.min(pos.y, vh - height - pad)),
      rotation: (Math.random() - 0.5) * 8,
      scale: 1,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      vr: (Math.random() - 0.5) * 0.02,
      width,
      height,
    };
  });
}

function SpotifyIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  );
}

function FloatingPlaylistCard({
  card,
  index,
  onBringToFront,
  zIndex,
  onOpen,
}: {
  card: FloatingCard;
  index: number;
  onBringToFront: (id: string) => void;
  zIndex: number;
  onOpen: (pl: Playlist) => void;
}) {
  const posRef = useRef({ cx: card.x, cy: card.y, cr: card.rotation, cvx: card.vx, cvy: card.vy, cvr: card.vr });
  const isDragging = useRef(false);
  const dragStart = useRef({ px: 0, py: 0, cx: 0, cy: 0 });
  const lastPointer = useRef({ x: 0, y: 0, t: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(card.x);
  const y = useMotionValue(card.y);
  const rotate = useMotionValue(card.rotation);

  const glowOpacity = useTransform(y, [0, window.innerHeight], [0.2, 0.08]);

  // Drift animation
  useEffect(() => {
    let animFrame: number;
    const p = posRef.current;
    const pad = 20;

    const drift = () => {
      if (isDragging.current) {
        animFrame = requestAnimationFrame(drift);
        return;
      }

      p.cvx += (Math.random() - 0.5) * 0.015;
      p.cvy += (Math.random() - 0.5) * 0.015;
      p.cvr += (Math.random() - 0.5) * 0.003;

      p.cvx *= 0.985;
      p.cvy *= 0.985;
      p.cvr *= 0.995;

      const maxV = 0.6;
      p.cvx = Math.max(-maxV, Math.min(maxV, p.cvx));
      p.cvy = Math.max(-maxV, Math.min(maxV, p.cvy));

      p.cx += p.cvx;
      p.cy += p.cvy;
      p.cr += p.cvr;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (p.cx < pad) { p.cx = pad; p.cvx = Math.abs(p.cvx) * 0.5; }
      if (p.cx > vw - card.width - pad) { p.cx = vw - card.width - pad; p.cvx = -Math.abs(p.cvx) * 0.5; }
      if (p.cy < pad) { p.cy = pad; p.cvy = Math.abs(p.cvy) * 0.5; }
      if (p.cy > vh - card.height - pad) { p.cy = vh - card.height - pad; p.cvy = -Math.abs(p.cvy) * 0.5; }

      p.cr = Math.max(-12, Math.min(12, p.cr));

      x.set(p.cx);
      y.set(p.cy);
      rotate.set(p.cr);

      animFrame = requestAnimationFrame(drift);
    };

    animFrame = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  // Manual pointer drag
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a')) return;

      isDragging.current = true;
      dragStart.current = { px: e.clientX, py: e.clientY, cx: posRef.current.cx, cy: posRef.current.cy };
      lastPointer.current = { x: e.clientX, y: e.clientY, t: performance.now() };
      el.setPointerCapture(e.pointerId);
      onBringToFront(card.pl.id);
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - dragStart.current.px;
      const dy = e.clientY - dragStart.current.py;
      const p = posRef.current;
      p.cx = dragStart.current.cx + dx;
      p.cy = dragStart.current.cy + dy;
      x.set(p.cx);
      y.set(p.cy);
      lastPointer.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging.current) return;
      isDragging.current = false;

      // Calculate throw velocity from last move
      const dt = Math.max(1, performance.now() - lastPointer.current.t);
      const vx = (e.clientX - lastPointer.current.x) / dt;
      const vy = (e.clientY - lastPointer.current.y) / dt;

      // Apply momentum - multiply for a nice throw feel
      const momentum = 12;
      posRef.current.cvx = vx * momentum;
      posRef.current.cvy = vy * momentum;
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);

    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="playlist-card"
      style={{
        x,
        y,
        rotate,
        width: card.width,
        height: card.height,
        zIndex,
        background: `linear-gradient(135deg, ${card.pl.color}12 0%, rgba(255,255,255,0.03) 100%)`,
        touchAction: 'none',
      }}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Glow behind card */}
      <motion.div
        style={{
          position: 'absolute',
          inset: -40,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${card.pl.color}20 0%, transparent 70%)`,
          opacity: glowOpacity,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      <div style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: card.width < 220 ? '20px' : '28px',
        pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        {/* Cover photo thumbnail */}
        <img
          src={card.pl.image}
          alt={card.pl.name}
          draggable={false}
          style={{
            width: card.width < 220 ? '48px' : '56px',
            height: card.width < 220 ? '48px' : '56px',
            borderRadius: '10px',
            objectFit: 'cover',
            flexShrink: 0,
          }}
        />

        {/* Text */}
        <div>
          <h2 style={{
            fontSize: card.width < 220 ? '20px' : '26px',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.2,
            marginBottom: '6px',
            letterSpacing: '-0.02em',
          }}>
            {card.pl.name}
          </h2>
          <p style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.4)',
            lineHeight: 1.4,
            marginBottom: '16px',
          }}>
            {card.pl.subtitle}
          </p>

          {/* Spotify button - only this opens the link */}
          <a
            href={card.pl.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(card.pl);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '100px',
              background: 'rgba(255,255,255,0.06)',
              color: card.pl.color,
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.02em',
              textDecoration: 'none',
              pointerEvents: 'auto',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
          >
            <SpotifyIcon size={16} />
            Play on Spotify
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + 'px';
        ref.current.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return <div ref={ref} className="cursor-glow" />;
}

export default function App() {
  const [cards] = useState(initCards);
  // Track z-index order: last item in array = top layer
  const [zOrder, setZOrder] = useState(() => ['love', 'bedroom', 'hits', 'badass']);

  const bringToFront = useCallback((id: string) => {
    setZOrder(prev => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter(pid => pid !== id), id];
    });
  }, []);

  const openSpotify = useCallback((_pl: Playlist) => {
    // link handled by <a> tag directly
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#050505', overflow: 'hidden' }}>
      {/* Noise texture */}
      <div className="noise" />

      {/* Ambient background blobs */}
      <motion.div
        className="ambient-blob"
        style={{ width: 500, height: 500, left: '-5%', top: '10%', background: '#1DB954' }}
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="ambient-blob"
        style={{ width: 400, height: 400, right: '-5%', top: '50%', background: '#8B5CF6' }}
        animate={{ x: [0, -30, 20, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="ambient-blob"
        style={{ width: 350, height: 350, left: '40%', bottom: '-10%', background: '#EC4899' }}
        animate={{ x: [0, 20, -30, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      />

      {/* Cursor glow (desktop only) */}
      <CursorGlow />

      {/* Center branding */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      >
        <div style={{
          fontSize: '11px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '4px',
          color: 'rgba(255,255,255,0.12)',
          marginBottom: '8px',
        }}>
          naše playlisty
        </div>
        <h1 style={{
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: 800,
          color: 'rgba(255,255,255,0.06)',
          letterSpacing: '-0.03em',
          lineHeight: 1,
        }}>
          drag &amp; play
        </h1>
      </motion.div>

      {/* Floating cards */}
      {cards.map((card, i) => (
        <FloatingPlaylistCard
          key={card.pl.id}
          card={card}
          index={i}
          zIndex={10 + zOrder.indexOf(card.pl.id)}
          onBringToFront={bringToFront}
          onOpen={openSpotify}
        />
      ))}

      {/* Bottom signature */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'fixed',
          bottom: 'max(20px, env(safe-area-inset-bottom, 20px))',
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 100,
          pointerEvents: 'none',
        }}
      >
        <span style={{
          fontSize: '11px',
          color: 'rgba(255,255,255,0.15)',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          fontWeight: 500,
        }}>
          A &amp; N
        </span>
      </motion.div>
    </div>
  );
}
