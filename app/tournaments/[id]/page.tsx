"use client";

interface TournamentDetailProps {
  params: {
    id: string;
  };
}

export default function TournamentDetailPage({ params }: TournamentDetailProps) {
  const { id } = params;

  // Hardcoded tournament data (will be replaced with database later)
  const tournament = {
    id: id,
    name: "PUBG Solo Showdown",
    game: "PUBG Mobile",
    status: "Live",
    slots: "58/64",
    prize: "₹5,000",
    fee: "₹49",
    startTime: "May 30, 2026 - 8:00 PM IST",
    description: "Join the ultimate PUBG Mobile solo tournament. Battle it out with 64 players for the grand prize!",
    rules: [
      "Solo mode only (TPP or FPP)",
      "Erangel map",
      "No teaming allowed",
      "Top 10 players win prizes",
      "Must join Discord for match coordination",
    ],
    prizeBreakdown: [
      { position: "1st Place", prize: "₹2,000" },
      { position: "2nd Place", prize: "₹1,200" },
      { position: "3rd Place", prize: "₹800" },
      { position: "4th-10th Place", prize: "₹150 each" },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0B0813] text-white font-sans antialiased">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        
        {/* Back Button */}
        <a
          href="/tournaments"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Tournaments
        </a>

        {/* Tournament Header */}
        <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {tournament.status}
                </span>
                <span className="text-sm text-gray-400">{tournament.game}</span>
              </div>
              <h1 className="text-4xl font-black mb-2">{tournament.name}</h1>
              <p className="text-gray-400">{tournament.description}</p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-right">
                <p className="text-sm text-gray-500 uppercase font-bold">Prize Pool</p>
                <p className="text-3xl font-black text-[#9061FF]">{tournament.prize}</p>
              </div>
              <button className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-8 py-3 rounded-xl font-bold transition-all">
                Join for {tournament.fee}
              </button>
            </div>
          </div>

          {/* Tournament Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-800/40">
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Slots</p>
              <p className="text-lg font-bold">{tournament.slots} filled</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Entry Fee</p>
              <p className="text-lg font-bold">{tournament.fee}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Start Time</p>
              <p className="text-lg font-bold">{tournament.startTime}</p>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Rules & Prize Breakdown */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Rules Section */}
            <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-4">Tournament Rules</h2>
              <ul className="space-y-3">
                {tournament.rules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-[#9061FF] mt-1">•</span>
                    <span className="text-gray-300">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prize Breakdown */}
            <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-4">Prize Breakdown</h2>
              <div className="space-y-3">
                {tournament.prizeBreakdown.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-4 bg-[#1D1833] rounded-lg border border-gray-800/40"
                  >
                    <span className="font-semibold">{item.position}</span>
                    <span className="text-[#9061FF] font-bold">{item.prize}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Registered Players */}
          <div className="lg:col-span-1">
            <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-6 sticky top-6">
              <h2 className="text-xl font-bold mb-4">Registered Players</h2>
              <p className="text-sm text-gray-400 mb-4">58 out of 64 slots filled</p>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-2 mb-6">
                <div className="bg-[#7C3AED] h-2 rounded-full" style={{ width: "90%" }}></div>
              </div>

              {/* Player List (dummy data) */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#1D1833] transition-colors">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold">
                      P{i + 1}
                    </div>
                    <span className="text-sm">Player{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
