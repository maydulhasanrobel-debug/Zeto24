
import React from 'react';
import { Tournament, TournamentStatus } from '../types';

interface TournamentCardProps {
  tournament: Tournament;
  onJoin: (id: string) => void;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onJoin }) => {
  const isFull = tournament.status === TournamentStatus.FULL;
  const isOngoing = tournament.status === TournamentStatus.ONGOING;

  return (
    <div className="glass rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 flex flex-col">
      <div className="relative h-48 w-full">
        <img 
          src={tournament.image} 
          alt={tournament.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full text-xs font-bold font-orbitron shadow-lg">
          {tournament.gameMode}
        </div>
        <div className="absolute top-4 right-4 bg-zinc-900/80 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
          {tournament.map}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold font-orbitron mb-2 line-clamp-1">{tournament.title}</h3>
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{tournament.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <span className="text-zinc-500 text-xs uppercase block">Prize Pool</span>
            <span className="text-green-400 font-bold">{tournament.prizePool}</span>
          </div>
          <div>
            <span className="text-zinc-500 text-xs uppercase block">Entry Fee</span>
            <span className="text-red-400 font-bold">{tournament.entryFee}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-zinc-400">Slots: {tournament.filledSlots}/{tournament.slots}</span>
            <span className="text-zinc-400">{Math.round((tournament.filledSlots / tournament.slots) * 100)}% Full</span>
          </div>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full ${isFull ? 'bg-red-500' : 'bg-red-600'}`} 
              style={{ width: `${(tournament.filledSlots / tournament.slots) * 100}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => onJoin(tournament.id)}
          disabled={isFull || isOngoing}
          className={`w-full py-3 rounded-lg font-bold font-orbitron transition-all ${
            isFull || isOngoing
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-500 text-white active:scale-95 shadow-lg shadow-red-900/20'
          }`}
        >
          {isFull ? 'TOURNAMENT FULL' : isOngoing ? 'ALREADY STARTED' : 'JOIN NOW'}
        </button>
      </div>
    </div>
  );
};

export default TournamentCard;
