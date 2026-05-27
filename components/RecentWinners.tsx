"useclient"

export default function RecentWinners() {
  const winners = [
    {
      game: "VALORANT",
      players: "64 players",
      tournament: "Midnight Ranked Clash",
      winner: "ArjunKills",
      prize: "₹12K",
    },
    {
      game: "PUBG MOBILE",
      players: "64 players",
      tournament: "Solo Showdown #41",
      winner: "RaghavX",
      prize: "₹5K",
    },
    {
      game: "COD MOBILE",
      players: "32 squads",
      tournament: "Weekend Squad Wars",
      winner: "Team Nexus",
      prize: "₹8K",
    },
    {
      game: "FREE FIRE",
      players: "48 players",
      tournament: "Friday Night Blitz",
      winner: "VirushX",
      prize: "₹3K",
    },
  ];

  return (
    <section className="bg-gray-950 text-white px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
            SECTION 4 — RECENT RESULTS
          </p>
          <h2 className="text-4xl font-bold">Latest winners</h2>
        </div>

        {/* Winners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {winners.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-purple-500 transition-colors"
            >
              {/* Game & Players */}
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                <span className="uppercase font-semibold">{item.game}</span>
                <span>•</span>
                <span>{item.players}</span>
              </div>

              {/* Tournament Name */}
              <h3 className="text-xl font-bold mb-4">{item.tournament}</h3>

              {/* Winner & Prize */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-purple-500 text-sm font-semibold">Winner</span>
                  <span className="text-white font-semibold">{item.winner}</span>
                </div>
                <div className="text-2xl font-bold text-purple-500">{item.prize}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
