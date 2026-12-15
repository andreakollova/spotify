export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  color: string;
  spotifyUrl: string;
}

export const playlists: Playlist[] = [
  {
    id: 'love',
    name: 'Love on Repeat',
    subtitle: 'Romanticke a akusticke pesnicky, ktore mi pripominaju teba a nas dve.',
    emoji: '♥',
    color: '#EC4899',
    spotifyUrl: 'https://open.spotify.com/playlist/1cnoaJJEmChGl49Yr75wN0',
  },
  {
    id: 'badass',
    name: 'Badass Energy',
    subtitle: 'Na cvicenie, beh alebo na dni, ked potrebujes poriadnu davku energie.',
    emoji: '🔥',
    color: '#F97316',
    spotifyUrl: 'https://open.spotify.com/playlist/436FNc9PTyXPVdLbyGUrKC',
  },
  {
    id: 'hits',
    name: 'Our Favourite Hits',
    subtitle: 'Nase oblubene pecky do auta, pri vareni aj pri spontannych taneckoch.',
    emoji: '🎵',
    color: '#1DB954',
    spotifyUrl: 'https://open.spotify.com/playlist/2kCJmZ9GGLOqzR5st8qB5L',
  },
  {
    id: 'bedroom',
    name: 'Bedroom Vibes',
    subtitle: 'Na nase spolocne vecery, bozkavanie a trochu nezbednejsie chvile.',
    emoji: '🌙',
    color: '#8B5CF6',
    spotifyUrl: 'https://open.spotify.com/playlist/72oHOEjStzC8FuqF5QJKba',
  },
];
