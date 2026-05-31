"useclient";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Sign up",
      description: "Create your free account in under a minute",
    },
    {
      number: "2",
      title: "Pick a tournament",
      description: "Choose your game and entry level",
    },
    {
      number: "3",
      title: "Play & compete",
      description: "Join the lobby, follow the rules, win rounds",
    },
    {
      number: "4",
      title: "Collect winnings",
      description: "Prize money sent directly to your UPI or wallet",
    },
  ];

  return (
    <section className="bg-gray-950 text-white px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
            SECTION 2 — HOW IT WORKS
          </p>
          <h2 className="text-4xl font-bold">Play in 4 simple steps</h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              {/* Number Circle */}
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              
              {/* Description */}
              <p className="text-gray-400 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
