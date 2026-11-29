import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Music, ExternalLink } from 'lucide-react';
import { playlists, Playlist } from './data';

type Screen = 'home' | 'playlist';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [activePlaylist, setActivePlaylist] = useState<Playlist | null>(null);

  const openPlaylist = (pl: Playlist) => {
    setActivePlaylist(pl);
    setScreen('playlist');
  };

  // HOME
  if (screen === 'home') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="min-h-dvh flex flex-col"
        style={{ background: '#121212', padding: '0 24px', paddingTop: 'max(20px, env(safe-area-inset-top, 20px))' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Music size={18} strokeWidth={1.5} color="#1DB954" />
          <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', color: '#1DB954' }}>
            Love on Repeat
          </span>
        </div>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '32px',
          fontWeight: 700,
          color: '#FFFFFF',
          lineHeight: 1.15,
          marginBottom: '8px',
        }}>
          Naše<br />playlisty
        </h1>

        <p style={{ fontSize: '13px', color: '#666', marginBottom: '12px', lineHeight: 1.6 }}>
          Niektoré pesničky už nikdy nebudú znieť<br />rovnako. Pretože mi pripomínajú teba.
        </p>

        <p style={{ fontSize: '11px', color: '#444', marginBottom: '40px' }}>
          🎶 4 playlisty &middot; ku každej pesničke krátky dôvod
        </p>

        {/* Playlist cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          {playlists.map((pl) => (
            <motion.button
              key={pl.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => openPlaylist(pl)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px',
                borderRadius: '16px',
                border: 'none',
                background: '#1A1A1A',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `${pl.color}15`,
                fontSize: '22px',
                flexShrink: 0,
              }}>
                {pl.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>
                  {pl.name}
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '3px' }}>
                  {pl.subtitle}
                </div>
              </div>
              <div style={{ fontSize: '11px', color: '#333', fontWeight: 500 }}>
                {pl.songs.length}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ textAlign: 'center', paddingBottom: 'max(32px, calc(env(safe-area-inset-bottom, 0px) + 16px))', paddingTop: '32px' }}>
          <p style={{ fontFamily: "'Pinyon Script', cursive", fontSize: '15px', color: '#B51D28' }}>
            S láskou, tvoja škriatkyňa &#9825;
          </p>
        </div>
      </motion.div>
    );
  }

  // PLAYLIST DETAIL
  if (screen === 'playlist' && activePlaylist) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="min-h-dvh flex flex-col"
        style={{ background: '#121212', padding: '0 24px', paddingTop: 'max(14px, env(safe-area-inset-top, 14px))' }}
      >
        {/* Back */}
        <button
          onClick={() => setScreen('home')}
          style={{ padding: '8px', marginLeft: '-4px', cursor: 'pointer', background: 'none', border: 'none', marginBottom: '24px' }}
        >
          <ChevronLeft size={22} strokeWidth={1.5} color="#FFFFFF" />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>{activePlaylist.emoji}</div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '28px',
            fontWeight: 700,
            color: '#FFFFFF',
            marginBottom: '6px',
          }}>
            {activePlaylist.name}
          </h2>
          <p style={{ fontSize: '13px', color: '#666' }}>{activePlaylist.subtitle}</p>

          {activePlaylist.spotifyUrl && (
            <a
              href={activePlaylist.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '16px',
                padding: '10px 20px',
                borderRadius: '20px',
                background: '#1DB954',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <ExternalLink size={14} strokeWidth={2} />
              Otvoriť na Spotify
            </a>
          )}
        </div>

        {/* Song list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingBottom: 'max(32px, calc(env(safe-area-inset-bottom, 0px) + 16px))' }}>
          {activePlaylist.songs.map((song, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: '14px',
                padding: '16px',
                borderRadius: '12px',
                background: i % 2 === 0 ? '#1A1A1A' : 'transparent',
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `${activePlaylist.color}15`,
                fontSize: '11px',
                fontWeight: 600,
                color: activePlaylist.color,
                flexShrink: 0,
                marginTop: '2px',
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>
                  {song.title}
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                  {song.artist}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#888',
                  marginTop: '8px',
                  lineHeight: 1.5,
                  fontStyle: 'italic',
                  paddingLeft: '8px',
                  borderLeft: `2px solid ${activePlaylist.color}30`,
                }}>
                  &ldquo;{song.reason}&rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
}
