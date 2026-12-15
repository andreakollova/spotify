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
  const positions = [
    { x: vw * 0.15, y: vh * 0.18 },
    { x: vw * 0.55, y: vh * 0.12 },
    { x: vw * 0.1, y: vh * 0.55 },
    { x: vw * 0.5, y: vh * 0.52 },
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
  onOpen,
}: {
  card: FloatingCard;
  index: number;
  onOpen: (pl: Playlist) => void;
}) {
  const x = useMotionValue(card.x);
  const y = useMotionValue(card.y);
  const rotate = useMotionValue(card.rotation);

  const springX = useSpring(x, { stiffness: 30, damping: 20, mass: 2 });
  const springY = useSpring(y, { stiffness: 30, damping: 20, mass: 2 });
  const springRotate = useSpring(rotate, { stiffness: 20, damping: 15 });

  // Gentle background glow that follows card
  const glowOpacity = useTransform(springY, [0, window.innerHeight], [0.2, 0.08]);

  useEffect(() => {
    let animFrame: number;
    let cx = card.x;
    let cy = card.y;
    let cr = card.rotation;
    let cvx = card.vx;
    let cvy = card.vy;
    let cvr = card.vr;
    const pad = 20;

    const drift = () => {
      // Slight random force
      cvx += (Math.random() - 0.5) * 0.015;
      cvy += (Math.random() - 0.5) * 0.015;
      cvr += (Math.random() - 0.5) * 0.003;

      // Damping
      cvx *= 0.998;
      cvy *= 0.998;
      cvr *= 0.995;

      // Clamp velocity
      const maxV = 0.6;
      cvx = Math.max(-maxV, Math.min(maxV, cvx));
      cvy = Math.max(-maxV, Math.min(maxV, cvy));

      cx += cvx;
      cy += cvy;
      cr += cvr;

      // Bounce off edges
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (cx < pad) { cx = pad; cvx = Math.abs(cvx) * 0.5; }
      if (cx > vw - card.width - pad) { cx = vw - card.width - pad; cvx = -Math.abs(cvx) * 0.5; }
      if (cy < pad) { cy = pad; cvy = Math.abs(cvy) * 0.5; }
      if (cy > vh - card.height - pad) { cy = vh - card.height - pad; cvy = -Math.abs(cvy) * 0.5; }

      // Clamp rotation
      cr = Math.max(-12, Math.min(12, cr));

      x.set(cx);
      y.set(cy);
      rotate.set(cr);

      animFrame = requestAnimationFrame(drift);
    };

    animFrame = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  return (
    <motion.div
      className="playlist-card"
      style={{
        x: springX,
        y: springY,
        rotate: springRotate,
        width: card.width,
        height: card.height,
        zIndex: 10 + index,
        background: `linear-gradient(135deg, ${card.pl.color}12 0%, rgba(255,255,255,0.03) 100%)`,
      }}
      whileHover={{ scale: 1.05, zIndex: 50 }}
      whileTap={{ scale: 0.97 }}
      drag
      dragMomentum={false}
      onDragEnd={(_e, info) => {
        x.set(info.point.x - card.width / 2);
        y.set(info.point.y - card.height / 2);
      }}
      onClick={() => onOpen(card.pl)}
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
        padding: card.width < 220 ? '24px' : '32px',
      }}>
        {/* Emoji */}
        <div style={{ fontSize: card.width < 220 ? '40px' : '52px', lineHeight: 1 }}>
          {card.pl.emoji}
        </div>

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

          {/* Spotify badge */}
          <div style={{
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
          }}>
            <SpotifyIcon size={16} />
            Play on Spotify
          </div>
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

  const openSpotify = useCallback((pl: Playlist) => {
    window.open(pl.spotifyUrl, '_blank', 'noopener,noreferrer');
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
          our playlists
        </div>
        <h1 style={{
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: 800,
          color: 'rgba(255,255,255,0.06)',
          letterSpacing: '-0.03em',
          lineHeight: 1,
        }}>
          tap to play
        </h1>
      </motion.div>

      {/* Floating cards */}
      {cards.map((card, i) => (
        <FloatingPlaylistCard key={card.pl.id} card={card} index={i} onOpen={openSpotify} />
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
