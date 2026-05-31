"use client";

import { useState } from "react";

export default function BrowseByGame() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Valorant", "PUBG Mobile", "COD Mobile", "BGMI", "Free Fire"];

  return (
    <section className="bg-black text-white px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-8">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
            SECTION 1 — BROWSE BY GAME
          </p>
          <h2 className="text-4xl font-bold mb-2">Find your tournament</h2>
          <p className="text-gray-400">Filter by the game you play</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Tournament Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-purple-500 transition-colors">
            <p className="text-purple-500 text-sm font-semibold uppercase mb-2">VALORANT</p>
            <h3 className="text-xl font-bold mb-3">Ranked Clash — Solo</h3>
            <p className="text-gray-400 text-sm mb-4">Starts in 1h 20m • 64 players</p>
            
            <div className="text-3xl font-bold text-purple-500 mb-4">₹12,000</div>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>57/64 slots filled</span>
                <span>89%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: "89%" }}></div>
              </div>
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors">
              Join for ₹49
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-purple-500 transition-colors">
            <p className="text-purple-500 text-sm font-semibold uppercase mb-2">PUBG MOBILE</p>
            <h3 className="text-xl font-bold mb-3">Solo Showdown</h3>
            <p className="text-gray-400 text-sm mb-4">Starts in 2h 10m • 64 players</p>
            
            <div className="text-3xl font-bold text-purple-500 mb-4">₹5,000</div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>46/64 slots filled</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: "72%" }}></div>
              </div>
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors">
              Join for ₹29
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-purple-500 transition-colors">
            <p className="text-purple-500 text-sm font-semibold uppercase mb-2">COD MOBILE</p>
            <h3 className="text-xl font-bold mb-3">Squad Wars — 4v4</h3>
            <p className="text-gray-400 text-sm mb-4">Tomorrow 8pm • 32 squads</p>
            
            <div className="text-3xl font-bold text-purple-500 mb-4">₹8,000</div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>16/32 slots filled</span>
                <span>50%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: "50%" }}></div>
              </div>
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors">
              Join for ₹99
            </button>
          </div>
          
        </div>
        {/* View All Tournaments Button */}
          <div className="text-center mt-10">
            <a
              href="/tournaments"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Tournaments
            </a>
          </div>

      </div>
    </section>
  );
}
