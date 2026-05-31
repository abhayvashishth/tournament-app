"useclient";

export default function LeaderboardPreview() {
  const topPlayers = [
    { rank: 1, name: "ArjunKills", game: "Valorant", points: "4,820 pts", avatar: "AK" },
    { rank: 2, name: "RaghavX", game: "BGMI", points: "4,310 pts", avatar: "RX" },
    { rank: 3, name: "SnipeNitro", game: "COD Mobile", points: "3,990 pts", avatar: "SN" },
    { rank: 4, name: "ProKillerYT", game: "Valorant", points: "3,740 pts", avatar: "PK" },
    { rank: 5, name: "VirushX", game: "Free Fire", points: "3,580 pts", avatar: "VR" },
  ];

  return (
    <section className="bg-black text-white px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
            SECTION 3 — LEADERBOARD PREVIEW
          </p>
          <h2 className="text-4xl font-bold mb-2">Top players this week</h2>
          <p className="text-gray-400">Updated after every tournament</p>
        </div>

        {/* Leaderboard List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {topPlayers.map((player) => (
            <div
              key={player.rank}
              className="bg-gray-900 border border-gray-800 rounded-lg p-5 flex items-center gap-4 hover:border-purple-500 transition-colors"
            >
              {/* Rank */}
              <div className="text-2xl font-bold text-gray-500 w-8">
                {player.rank}
              </div>

              {/* Avatar */}
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center font-bold text-sm">
                {player.avatar}
              </div>

              {/* Player Info */}
              <div className="flex-1">
                <h3 className="font-bold text-lg">{player.name}</h3>
                <p className="text-sm text-gray-400">{player.game}</p>
              </div>

              {/* Points */}
              <div className="text-purple-500 font-bold text-lg">
                {player.points}
              </div>
            </div>
          ))}
        </div>

        {/* View Full Leaderboard Button */}
        <div className="text-center mt-10">
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            View Full Leaderboard
          </button>
        </div>
      </div>
    </section>
  );
}
