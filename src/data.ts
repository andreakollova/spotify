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
    id: 'hits',
    name: 'Our Favourite Hits',
    subtitle: 'Naše obľúbené pecky do auta, pri varení aj pri spontánnych tanečkoch.',
    image: '/hits.png',
    color: '#1DB954',
    spotifyUrl: 'https://open.spotify.com/playlist/2kCJmZ9GGLOqzR5st8qB5L',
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
    id: 'love',
    name: 'Love on Repeat',
    subtitle: 'Romantické a akustické pesničky, ktoré mi pripomínajú teba a nás dve.',
    image: '/love.png',
    color: '#ffffff',
    spotifyUrl: 'https://open.spotify.com/playlist/1cnoaJJEmChGl49Yr75wN0',
  },
  {
    id: 'bedroom',
    name: 'Bedroom Vibes',
    subtitle: 'Na naše spoločné večery, bozkávanie a trochu nezbednejšie chvíle.',
    image: '/bedroom.png',
    color: '#E53E3E',
    spotifyUrl: 'https://open.spotify.com/playlist/72oHOEjStzC8FuqF5QJKba',
  },
];
