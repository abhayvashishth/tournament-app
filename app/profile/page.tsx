"use client";

export default function ProfilePage() {
  // Dummy user data (will be replaced with auth + database later)
  const user = {
    name: "ArjunKills",
    username: "@arjunkills",
    avatar: "AK",
    rank: 1,
    points: 4820,
    wins: 12,
    totalTournaments: 25,
    winRate: "48%",
  };

  const tournamentHistory = [
    { id: 1, name: "PUBG Solo Showdown", game: "PUBG Mobile", position: "1st", prize: "₹2,000", date: "May 28, 2026" },
    { id: 2, name: "Valorant Ranked Clash", game: "Valorant", position: "3rd", prize: "₹800", date: "May 25, 2026" },
    { id: 3, name: "COD Squad Wars", game: "COD Mobile", position: "5th", prize: "₹150", date: "May 20, 2026" },
  ];

  return (
    <main className="min-h-screen bg-[#0B0813] text-white font-sans antialiased">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        
        {/* Profile Header */}
        <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            
            {/* Avatar */}
            <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-3xl font-bold">
              {user.avatar}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-black mb-1">{user.name}</h1>
              <p className="text-gray-400 mb-4">{user.username}</p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold">Rank</p>
                  <p className="text-2xl font-bold text-[#9061FF]">#{user.rank}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold">Points</p>
                  <p className="text-2xl font-bold">{user.points.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold">Wins</p>
                  <p className="text-2xl font-bold">{user.wins}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold">Win Rate</p>
                  <p className="text-2xl font-bold">{user.winRate}</p>
                </div>
              </div>
            </div>

            {/* Edit Profile Button */}
            <button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Tournament History */}
        <div className="bg-[#141023] border border-gray-800/40 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6">Tournament History</h2>
          
          <div className="space-y-4">
            {tournamentHistory.map((tournament) => (
              <div
                key={tournament.id}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-[#1D1833] rounded-lg border border-gray-800/40 hover:border-gray-700 transition-colors"
              >
                <div>
                  <h3 className="font-bold text-lg mb-1">{tournament.name}</h3>
                  <p className="text-sm text-gray-400">{tournament.game} • {tournament.date}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Position</p>
                    <p className="font-bold">{tournament.position}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Prize</p>
                    <p className="font-bold text-[#9061FF]">{tournament.prize}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-6">
            <button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              View All Tournaments
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
