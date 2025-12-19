
import React, { useState } from 'react';
import { MOCK_TOURNAMENTS, MOCK_LEADERBOARD } from './constants';
import TournamentCard from './components/TournamentCard';
import AICoach from './components/AICoach';

type View = 'tournaments' | 'leaderboard' | 'profile';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('tournaments');
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  const handleJoin = (id: string) => {
    if (!joinedIds.includes(id)) {
      setJoinedIds([...joinedIds, id]);
      alert("Successfully registered for the tournament! Prepare for battle!");
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'tournaments':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_TOURNAMENTS.map(t => (
              <TournamentCard 
                key={t.id} 
                tournament={{
                  ...t,
                  filledSlots: joinedIds.includes(t.id) ? t.filledSlots + 1 : t.filledSlots
                }} 
                onJoin={handleJoin} 
              />
            ))}
          </div>
        );
      case 'leaderboard':
        return (
          <div className="glass rounded-2xl overflow-hidden animate-in fade-in duration-500">
            <div className="p-8 bg-zinc-800/30 border-b border-zinc-700">
              <h2 className="text-3xl font-orbitron font-bold text-red-600">Global Hall of Fame</h2>
              <p className="text-zinc-400">Season 24 TOP Warriors</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-900/50 text-zinc-500 uppercase text-xs">
                  <tr>
                    <th className="px-8 py-4">Rank</th>
                    <th className="px-8 py-4">Survivor</th>
                    <th className="px-8 py-4">Kills</th>
                    <th className="px-8 py-4">Booyahs</th>
                    <th className="px-8 py-4">Matches</th>
                    <th className="px-8 py-4">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {MOCK_LEADERBOARD.map((p) => (
                    <tr key={p.rank} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="px-8 py-6">
                        <span className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                          p.rank === 1 ? 'bg-yellow-500 text-black' : 
                          p.rank === 2 ? 'bg-zinc-400 text-black' : 
                          p.rank === 3 ? 'bg-amber-600 text-black' : 'bg-zinc-800'
                        }`}>
                          {p.rank}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-bold text-zinc-100">{p.name}</td>
                      <td className="px-8 py-6 text-zinc-300">{p.kills}</td>
                      <td className="px-8 py-6 text-zinc-300">{p.booyahs}</td>
                      <td className="px-8 py-6 text-zinc-300">{p.matchesPlayed}</td>
                      <td className="px-8 py-6 font-orbitron text-red-500 font-bold">{p.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-left duration-500">
            <div className="glass p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-32 rounded-full border-4 border-red-600 overflow-hidden shadow-2xl shadow-red-600/20">
                <img src="https://picsum.photos/seed/user1/200" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-4xl font-orbitron font-bold mb-2">IgniteWarrior</h2>
                <div className="flex gap-4 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-zinc-800 rounded-full text-xs font-semibold text-zinc-400">Level 64</span>
                  <span className="px-3 py-1 bg-red-900/30 text-red-400 rounded-full text-xs font-semibold">Heroic II</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="bg-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-500">Edit Profile</button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'K/D Ratio', value: '3.42' },
                { label: 'Win Rate', value: '28%' },
                { label: 'Headshots', value: '45%' },
                { label: 'Avg Dmg', value: '1,240' }
              ].map(stat => (
                <div key={stat.label} className="glass p-6 rounded-2xl text-center">
                  <span className="text-zinc-500 text-xs block mb-1 uppercase">{stat.label}</span>
                  <span className="text-2xl font-bold font-orbitron">{stat.value}</span>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-orbitron font-bold">My Registered Tournaments</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {joinedIds.length > 0 ? (
                MOCK_TOURNAMENTS.filter(t => joinedIds.includes(t.id)).map(t => (
                  <div key={t.id} className="glass p-6 rounded-2xl flex gap-4 items-center">
                    <img src={t.image} className="w-20 h-20 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{t.title}</h4>
                      <p className="text-zinc-500 text-sm">Starts on {new Date(t.startDate).toLocaleDateString()}</p>
                      <button className="text-red-500 text-xs font-bold mt-2 hover:underline">VIEW MATCH DETAILS</button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-zinc-500 glass rounded-2xl">
                  You haven't joined any tournaments yet.
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <nav className="glass sticky top-0 z-40 border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center transform rotate-12 shadow-lg shadow-red-900/40">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-white transform -rotate-12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
              </svg>
            </div>
            <h1 className="text-2xl font-orbitron font-bold tracking-tighter text-white">IGNITE<span className="text-red-600">FF</span></h1>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {[
              { id: 'tournaments', label: 'Tournaments' },
              { id: 'leaderboard', label: 'Leaderboard' },
              { id: 'profile', label: 'My Hub' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id as View)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  currentView === tab.id 
                    ? 'bg-red-600/10 text-red-500' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold text-white">IgniteWarrior</span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden cursor-pointer hover:ring-2 ring-red-600 transition-all">
              <img src="https://picsum.photos/seed/user1/100" alt="Avatar" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section (only on tournaments view) */}
        {currentView === 'tournaments' && (
          <div className="mb-12 relative rounded-3xl overflow-hidden glass h-[300px] md:h-[400px]">
            <img 
              src="https://picsum.photos/seed/hero/1200/600" 
              className="w-full h-full object-cover opacity-60" 
              alt="Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent flex flex-col justify-end p-8 md:p-16">
              <span className="text-red-500 font-bold font-orbitron tracking-widest text-sm mb-4 uppercase">Featured Championship</span>
              <h2 className="text-4xl md:text-6xl font-orbitron font-extrabold text-white mb-6 leading-tight">
                DOMINATE THE <br /><span className="text-red-600">BATTLEGROUND</span>
              </h2>
              <div className="flex gap-4">
                <button className="bg-red-600 hover:bg-red-500 px-8 py-3 rounded-xl font-bold font-orbitron transition-all active:scale-95 shadow-xl shadow-red-900/40">
                  JOIN MAJOR
                </button>
                <button className="bg-zinc-800/80 backdrop-blur-md hover:bg-zinc-700 px-8 py-3 rounded-xl font-bold font-orbitron transition-all active:scale-95">
                  VIEW BRACKET
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Section Title */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-orbitron font-bold uppercase tracking-wide">
              {currentView === 'tournaments' ? 'Active Tournaments' : 
               currentView === 'leaderboard' ? 'Global Standings' : 'Player Profile'}
            </h2>
            <div className="w-20 h-1.5 bg-red-600 mt-2 rounded-full"></div>
          </div>
          
          {currentView === 'tournaments' && (
            <div className="flex gap-2">
              <select className="bg-zinc-900 border border-zinc-800 text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-red-600">
                <option>All Modes</option>
                <option>Squad</option>
                <option>Duo</option>
                <option>Solo</option>
              </select>
            </div>
          )}
        </div>

        {renderContent()}
      </main>

      {/* AI Assistant Overlay */}
      <AICoach />

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass h-16 flex items-center justify-around border-t border-zinc-800 z-40 px-6">
        {[
          { id: 'tournaments', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125V6.375c0-.621-.504-1.125-1.125-1.125H3.375zM11.25 15.75h4.25m-4.25 2.25h4.25m-8.25-6h8.25" /> },
          { id: 'leaderboard', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /> },
          { id: 'profile', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /> }
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setCurrentView(item.id as View)}
            className={`p-2 rounded-full transition-all ${currentView === item.id ? 'bg-red-600 text-white' : 'text-zinc-500'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              {item.icon}
            </svg>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
