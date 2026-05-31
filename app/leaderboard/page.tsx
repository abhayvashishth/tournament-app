"use client";

export default function LeaderboardPage() {
  // Dummy data (will be replaced with database later)
  const players = [
    { rank: 1, name: "ArjunKills", game: "Valorant", points: 4820, wins: 12, avatar: "AK" },
    { rank: 2, name: "RaghavX", game: "BGMI", points: 4310, wins: 10, avatar: "RX" },
    { rank: 3, name: "SnipeNitro", game: "COD Mobile", points: 3990, wins: 9, avatar: "SN" },
    { rank: 4, name: "ProKillerYT", game: "Valorant", points: 3740, wins: 8, avatar: "PK" },
    { rank: 5, name: "VirushX", game: "Free Fire", points: 3580, wins: 7, avatar: "VR" },
    { rank: 6, name: "GamerBoy", game: "PUBG Mobile", points: 3420, wins: 6, avatar: "GB" },
    { rank: 7, name: "NinjaX", game: "Valorant", points: 3210, wins: 6, avatar: "NX" },
    { rank: 8, name: "ShadowKing", game: "COD Mobile", points: 3050, wins: 5, avatar: "SK" },
    { rank: 9, name: "PhoenixYT", game: "BGMI", points: 2890, wins: 5, avatar: "PY" },
    { rank: 10, name: "TigerPro", game: "Free Fire", points: 2730, wins: 4, avatar: "TP" },
  ];

  return (
    <main className="min-h-screen bg-[#0B0813] text-white font-sans antialiased">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">
            Global <span className="text-[#9061FF]">Leaderboard</span>
          </h1>
          <p className="text-gray-400">Top players ranked by tournament performance</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["All Games", "Valorant", "PUBG Mobile", "COD Mobile", "BGMI", "Free Fire"].map((filter, idx) => (
            <button
              key={idx}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                idx === 0
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="bg-[#141023] border border-gray-800/40 rounded-2xl overflow-hidden">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-[#1D1833] border-b border-gray-800/40 text-sm font-bold text-gray-400 uppercase">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">Player</div>
            <div className="col-span-3">Game</div>
            <div className="col-span-2">Points</div>
            <div className="col-span-2">Wins</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-800/40">
            {players.map((player) => (
              <div
                key={player.rank}
                className="grid grid-cols-12 gap-4 p-4 hover:bg-[#1D1833] transition-colors items-center"
              >
                {/* Rank */}
                <div className="col-span-1">
                  <span className="text-2xl font-bold text-gray-500">#{player.rank}</span>
                </div>

                {/* Player */}
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold text-sm">
                    {player.avatar}
                  </div>
                  <span className="font-bold">{player.name}</span>
                </div>

                {/* Game */}
                <div className="col-span-3 text-gray-400">{player.game}</div>

                {/* Points */}
                <div className="col-span-2 text-[#9061FF] font-bold">{player.points.toLocaleString()} pts</div>

                {/* Wins */}
                <div className="col-span-2 text-gray-300">{player.wins} wins</div>
              </div>
            ))}
          </div>

        </div>

        {/* Pagination (dummy) */}
        <div className="flex justify-center gap-2 mt-8">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold">1</button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700">2</button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700">3</button>
        </div>

      </div>
    </main>
  );
}
