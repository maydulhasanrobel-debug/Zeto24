
export enum TournamentStatus {
  OPEN = 'OPEN',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
  FULL = 'FULL'
}

export interface Tournament {
  id: string;
  title: string;
  description: string;
  prizePool: string;
  entryFee: string;
  slots: number;
  filledSlots: number;
  startDate: string;
  image: string;
  status: TournamentStatus;
  gameMode: 'Solo' | 'Duo' | 'Squad';
  map: 'Bermuda' | 'Purgatory' | 'Kalahari' | 'Alpine';
}

export interface PlayerStats {
  rank: number;
  name: string;
  kills: number;
  booyahs: number;
  matchesPlayed: number;
  points: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
