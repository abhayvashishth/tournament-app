"useclient";

// Define explicit TypeScript types for our tournament items
interface Tournament {
  id: number;
  name: string;
  slots: string;
  prize: string;
  tag: string | null;
}

export default function HeroSection() {
  const tournaments: Tournament[] = [
    { id: 1, name: 'PUBG Solo Showdown', slots: '58/64 slots filled', prize: '₹5K', tag: null },
    { id: 2, name: 'Valorant Ranked Clash', slots: 'Almost full', prize: '₹12K', tag: 'Almost full' },
    { id: 3, name: 'COD Squad Wars', slots: '24/32 slots filled', prize: '₹8K', tag: null },
    { id: 4, name: 'Delta Force Mobile', slots: '10/16 slots filled', prize: '₹3K', tag: null },
    { id: 5, name: 'Rainbow Six Mobile', slots: '7/10 slots filled', prize: '₹4K', tag: null },
    { id: 6, name: 'Asphalt Legends Unite', slots: '4/8 slots filled', prize: '₹2K', tag: null },
    { id: 7, name: 'Free Fire', slots: '23/50 slots filled', prize: '₹4K', tag: null },
  ];

  return (
    <section className="w-full bg-[#0B0813] text-white font-sans antialiased">
      {/* The structural boundary wrapper:
        - max-w-7xl mx-auto keeps your layout perfectly aligned with the sections below it.
        - px-6 md:px-12 creates the side cushion so it doesn't touch the screen borders.
      */}
      <div className="max-w-7xl mx-auto px-6 md:px-6 py-12 md:py-20">
        
        {/* Pure Flexbox Container: Stacks on mobile, splits 60/40 on desktop */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start justify-between">
          
          {/* Left Column: Typography & Action Stack (60% width on desktop) */}
          <div className="w-full lg:w-[60%] flex flex-col space-y-8">
            
            {/* Live Indicator */}
            <div className="flex items-center gap-2 self-start">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold">
                LIVE NOW — <span className="text-white">312 players competing</span>
              </span>
            </div>

            {/* Title & Headline Text */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
                India's Biggest <br />
                Mobile Tournament <br />
                <span className="text-[#9061FF]">Platform.</span>
              </h1>
              <p className="text-gray-400 text-base md:text-lg font-medium max-w-md">
                Real tournaments. Real prize money. No bots.
              </p>
            </div>

            {/* Countdown Sub-layout */}
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest text-gray-500 uppercase block">
                Next Tournament Starts In
              </span>
              <div className="flex gap-3">
                {[
                  { value: '02', label: 'HRS' },
                  { value: '14', label: 'MIN' },
                  { value: '33', label: 'SEC' }
                ].map((time, idx) => (
                  <div key={idx} className="bg-[#151124] border border-gray-800/60 rounded-xl px-4 py-3 min-w-[70px] text-center">
                    <div className="text-2xl font-bold font-mono tracking-tight text-white">{time.value}</div>
                    <div className="text-[10px] font-bold text-gray-500 tracking-wider mt-0.5">{time.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Purple Call-To-Action Button */}
            <button className="w-full sm:max-w-md bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-base shadow-xl shadow-[#7C3AED]/25">
              Join for ₹49 → Win ₹10,000
            </button>
          </div>

          {/* Right Column: Tournament Cards List (40% width on desktop) */}
          <div className="w-full lg:w-[40%] flex flex-col space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-gray-500 uppercase">
              Trending Tournaments
            </h2>
            
            {/* Cards container list stacking cleanly via flex-col */}
            <div className="flex flex-col gap-3">
              {tournaments.map((tournament) => {
                const isFeatured = tournament.tag !== null;
                return (
                  <div
                    key={tournament.id}
                    className={`p-4 rounded-xl flex items-center justify-between transition-all duration-200 bg-[#141023] border ${
                      isFeatured 
                        ? 'border-[#7C3AED] shadow-lg shadow-[#7C3AED]/5' 
                        : 'border-gray-800/40 hover:border-gray-700/60'
                    }`}
                  >
                    <div className="flex flex-col space-y-1">
                      <h3 className="font-bold text-sm md:text-base text-white tracking-wide">
                        {tournament.name}
                      </h3>
                      {isFeatured ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#A78BFA]">
                          🔥 {tournament.slots}
                        </span>
                      ) : (
                        <p className="text-xs font-medium text-gray-500">
                          {tournament.slots}
                        </p>
                      )}
                    </div>
                    <span className="text-base md:text-lg font-black text-[#9061FF] tracking-tight">
                      {tournament.prize}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}