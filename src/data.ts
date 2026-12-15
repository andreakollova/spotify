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
    subtitle: 'Romantické a akustické pesničky, ktoré mi pripomínajú teba a nás dve.',
    image: '/love.png',
    color: '#EC4899',
    spotifyUrl: 'https://open.spotify.com/playlist/1cnoaJJEmChGl49Yr75wN0',
  },
  {
    id: 'badass',
    name: 'Badass Energy',
    subtitle: 'Na cvičenie, beh alebo na dni, keď potrebuješ poriadnu dávku energie.',
    image: '/badass.png',
    color: '#F97316',
    spotifyUrl: 'https://open.spotify.com/playlist/436FNc9PTyXPVdLbyGUrKC',
  },
  {
    id: 'hits',
    name: 'Our Favourite Hits',
    subtitle: 'Naše obľúbené pecky do auta, pri varení aj pri spontánnych tanečkoch.',
    image: '/hits.png',
    color: '#1DB954',
    spotifyUrl: 'https://open.spotify.com/playlist/2kCJmZ9GGLOqzR5st8qB5L',
  },
  {
    id: 'bedroom',
    name: 'Bedroom Vibes',
    subtitle: 'Na naše spoločné večery, bozkávanie a trochu nezbednejšie chvíle.',
    image: '/bedroom.png',
    color: '#8B5CF6',
    spotifyUrl: 'https://open.spotify.com/playlist/72oHOEjStzC8FuqF5QJKba',
  },
];
