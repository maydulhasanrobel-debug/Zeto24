
import { Tournament, TournamentStatus, PlayerStats } from './types';

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    title: 'Free Fire Pro Series - Season 5',
    description: 'The ultimate battleground for elite squads. Show your tactical prowess and win big.',
    prizePool: '$10,000',
    entryFee: 'Free',
    slots: 48,
    filledSlots: 32,
    startDate: '2024-05-20T18:00:00Z',
    image: 'https://picsum.photos/seed/ff1/800/400',
    status: TournamentStatus.OPEN,
    gameMode: 'Squad',
    map: 'Bermuda'
  },
  {
    id: '2',
    title: 'Solo King Challenge',
    description: 'Think you are the best solo player? Prove it on the Kalahari sands.',
    prizePool: '$2,500',
    entryFee: '50 Diamonds',
    slots: 100,
    filledSlots: 98,
    startDate: '2024-05-22T14:00:00Z',
    image: 'https://picsum.photos/seed/ff2/800/400',
    status: TournamentStatus.FULL,
    gameMode: 'Solo',
    map: 'Kalahari'
  },
  {
    id: '3',
    title: 'Duo Dynamite Masters',
    description: 'Double the trouble, double the fun. Partner up and dominate the Purgatory.',
    prizePool: '$5,000',
    entryFee: 'Free',
    slots: 24,
    filledSlots: 10,
    startDate: '2024-05-25T20:00:00Z',
    image: 'https://picsum.photos/seed/ff3/800/400',
    status: TournamentStatus.OPEN,
    gameMode: 'Duo',
    map: 'Purgatory'
  },
  {
    id: '4',
    title: 'Bermuda Midnight Scrims',
    description: 'Night battles under the stars. High intensity, fast-paced action.',
    prizePool: '$1,200',
    entryFee: '20 Diamonds',
    slots: 12,
    filledSlots: 12,
    startDate: '2024-05-18T22:00:00Z',
    image: 'https://picsum.photos/seed/ff4/800/400',
    status: TournamentStatus.ONGOING,
    gameMode: 'Squad',
    map: 'Bermuda'
  }
];

export const MOCK_LEADERBOARD: PlayerStats[] = [
  { rank: 1, name: 'SlayerFF', kills: 452, booyahs: 45, matchesPlayed: 120, points: 2850 },
  { rank: 2, name: 'ShadowX', kills: 410, booyahs: 38, matchesPlayed: 115, points: 2640 },
  { rank: 3, name: 'HeadHunter', kills: 395, booyahs: 32, matchesPlayed: 130, points: 2410 },
  { rank: 4, name: 'ArcticVibe', kills: 380, booyahs: 30, matchesPlayed: 110, points: 2280 },
  { rank: 5, name: 'FireStorm', kills: 355, booyahs: 28, matchesPlayed: 105, points: 2150 },
];
