"useclient"

export default function SocialStats() {
  const stats = [
    {
      value: "18,000+",
      label: "Registered players",
    },
    {
      value: "620+",
      label: "Tournaments hosted",
    },
    {
      value: "₹28L+",
      label: "Prize money paid out",
    },
    {
      value: "4.8 ★",
      label: "Average player rating",
    },
  ];

  return (
    <section className="bg-black text-white px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
            SECTION 5 — SOCIAL PROOF
          </p>
          <h2 className="text-4xl font-bold">By the numbers</h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-lg p-8 text-center hover:border-purple-500 transition-colors"
            >
              <div className="text-4xl font-bold text-purple-500 mb-2">
                {stat.value}
              </div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
