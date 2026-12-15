export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  color: string;
  spotifyUrl: string;
}

export const playlists: Playlist[] = [
  {
    id: 'love',
    name: 'Love on Repeat',
    subtitle: 'Romanticke a akusticke pesnicky, ktore mi pripominaju teba a nas dve.',
    image: '/love.png',
    color: '#EC4899',
    spotifyUrl: 'https://open.spotify.com/playlist/1cnoaJJEmChGl49Yr75wN0',
  },
  {
    id: 'badass',
    name: 'Badass Energy',
    subtitle: 'Na cvicenie, beh alebo na dni, ked potrebujes poriadnu davku energie.',
    image: '/badass.png',
    color: '#F97316',
    spotifyUrl: 'https://open.spotify.com/playlist/436FNc9PTyXPVdLbyGUrKC',
  },
  {
    id: 'hits',
    name: 'Our Favourite Hits',
    subtitle: 'Nase oblubene pecky do auta, pri vareni aj pri spontannych taneckoch.',
    image: '/hits.png',
    color: '#1DB954',
    spotifyUrl: 'https://open.spotify.com/playlist/2kCJmZ9GGLOqzR5st8qB5L',
  },
  {
    id: 'bedroom',
    name: 'Bedroom Vibes',
    subtitle: 'Na nase spolocne vecery, bozkavanie a trochu nezbednejsie chvile.',
    image: '/bedroom.png',
    color: '#8B5CF6',
    spotifyUrl: 'https://open.spotify.com/playlist/72oHOEjStzC8FuqF5QJKba',
  },
];
