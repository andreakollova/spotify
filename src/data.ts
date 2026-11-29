export interface Song {
  title: string;
  artist: string;
  reason: string;
}

export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  color: string;
  spotifyUrl: string; // doplníš neskôr
  songs: Song[];
}

export const playlists: Playlist[] = [
  {
    id: 'us',
    name: 'Naše pesničky',
    subtitle: 'Pesničky, ktoré sú len naše',
    emoji: '💕',
    color: '#E8456B',
    spotifyUrl: '',
    songs: [
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod, prečo ti ju pripomína.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
    ],
  },
  {
    id: 'road',
    name: 'Na cestu',
    subtitle: 'Keď ideme spolu autom',
    emoji: '🚗',
    color: '#1DB954',
    spotifyUrl: '',
    songs: [
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
    ],
  },
  {
    id: 'mood',
    name: 'Nálada na večer',
    subtitle: 'Na spoločný večer doma',
    emoji: '🕯️',
    color: '#C5A46D',
    spotifyUrl: '',
    songs: [
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
    ],
  },
  {
    id: 'missing',
    name: 'Keď mi chýbaš',
    subtitle: 'Pesničky na smutné chvíle',
    emoji: '💫',
    color: '#7C6FAB',
    spotifyUrl: '',
    songs: [
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
      { title: 'Doplň pesničku', artist: 'Doplň interpreta', reason: 'Doplň dôvod.' },
    ],
  },
];
