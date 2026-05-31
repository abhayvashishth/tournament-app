"use client";

interface Tournament {
  id: number;
  name: string;
  game: string;
  slots: string;
  prize: string;
  fee: string;
  status: 'Live' | 'Upcoming' | 'Full';
  timing: string;
}

export default function TournamentsPage() {
  // Expanded dataset for a full list view
  const allTournaments: Tournament[] = [
    { id: 1, name: 'PUBG Solo Showdown', game: 'PUBG Mobile', slots: '58/64 slots filled', prize: 'Core Pool: ₹5K', fee: '₹49', status: 'Live', timing: 'Starts in 2h 14m' },
    { id: 2, name: 'Valorant Ranked Clash', game: 'Valorant', slots: '64/64 slots filled', prize: 'Grand Pool: ₹12K', fee: '₹99', status: 'Full', timing: 'Registration Closed' },
    { id: 3, name: 'COD Squad Wars', game: 'Call of Duty', slots: '24/32 slots filled', prize: 'Pool: ₹8K', fee: '₹79', status: 'Upcoming', timing: 'Starts Tomorrow' },
    { id: 4, name: 'Delta Force Mobile', game: 'Delta Force', slots: '10/16 slots filled', prize: 'Pool: ₹3K', fee: 'Free', status: 'Upcoming', timing: 'Starts May 30' },
    { id: 5, name: 'BGMI Ultimate Trio', game: 'BGMI', slots: '120/200 slots filled', prize: 'Mega Pool: ₹25K', fee: '₹149', status: 'Upcoming', timing: 'Starts June 1' },
    { id: 6, name: 'Free Fire Clash Squad', game: 'Free Fire', slots: '42/48 slots filled', prize: 'Pool: ₹6K', fee: '₹39', status: 'Live', timing: 'Matches Live' },
  ];

  return (
    <main className="min-h-screen bg-[#0B0813] text-white font-sans antialiased selection:bg-[#7C3AED]">
      {/* Structural Wrapper matching the Hero layout container boundaries */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        
        {/* Page Header Stack */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-950">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">
              Explore <span className="text-[#9061FF]">Tournaments</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Find a match, pay entry fees securely, and climb the ranks.
            </p>
          </div>

          {/* Simple Navigation/Filter Pills using Flexbox */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {['All Matches', 'Live', 'Upcoming', 'My Registrations'].map((tab, idx) => (
              <button 
                key={idx} 
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all ${
                  idx === 0 
                    ? 'bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/20' 
                    : 'bg-[#141023] text-gray-400 hover:text-white border border-gray-800/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Game Sorting Filter Sub-Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-between items-center">
          <input 
            type="text" 
            placeholder="Search game or tournament title..." 
            className="w-full sm:max-w-xs bg-[#141023] border border-gray-800/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#7C3AED] transition-colors text-white placeholder:text-gray-600"
          />
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest self-end sm:self-center">
            Showing {allTournaments.length} available battles
          </span>
        </div>

        {/* Tournaments Grid/Flex Stack Section */}
        <div className="flex flex-col space-y-4 mt-8">
          {allTournaments.map((tournament) => {
            const isLive = tournament.status === 'Live';
            const isFull = tournament.status === 'Full';

            return (
              <div 
                key={tournament.id}
                className="w-full bg-[#141023] border border-gray-800/30 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-gray-800 transition-all duration-200"
              >
                {/* Left Side Group: Main Info Stack */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full md:w-auto">
                  {/* Game Label Dummy Square Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#1D1833] flex items-center justify-center font-black text-sm text-[#9061FF] border border-gray-800/40 shrink-0">
                    {tournament.game.substring(0, 2).toUpperCase()}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base md:text-lg font-bold tracking-wide text-white">
                        {tournament.name}
                      </h3>
                      {/* Dynamic Status Badges */}
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                        isLive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        isFull ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                        'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {tournament.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-medium text-gray-400 flex-wrap">
                      <span>Game: <strong className="text-gray-300">{tournament.game}</strong></span>
                      <span className="text-gray-600">•</span>
                      <span>{tournament.slots}</span>
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-400">{tournament.timing}</span>
                    </div>
                  </div>
                </div>

                {/* Right Side Group: Pricing details & Interactive Buttons */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-gray-800/40">
                  <div className="flex flex-col text-left md:text-right">
                    <span className="text-xs text-gray-500 font-bold tracking-wider uppercase">Prize Pool</span>
                    <span className="text-lg font-black text-[#9061FF] tracking-tight">{tournament.prize}</span>
                  </div>

                  <button 
                    disabled={isFull}
                    className={`px-5 py-3 rounded-xl font-bold text-sm transition-all duration-150 whitespace-nowrap ${
                      isFull 
                        ? 'bg-gray-800/40 text-gray-500 cursor-not-allowed' 
                        : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white active:scale-95 shadow-md shadow-[#7C3AED]/10'
                    }`}
                  >
                    {isFull ? 'Filled Up' : `Join Card (${tournament.fee})`}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}