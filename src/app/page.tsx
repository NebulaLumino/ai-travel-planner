"use client";
import { useState } from "react";

export default function TravelPlannerPage() {
  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelStyle, setTravelStyle] = useState("");
  const [travelers, setTravelers] = useState("");
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert travel planner. Create a comprehensive trip plan for:

- From: ${origin}
- Destination: ${destination}
- Dates: ${startDate} to ${endDate}
- Travel Style: ${travelStyle}
- Number of Travelers: ${travelers}
- Interests: ${interests}
- Budget: ${budget}

Provide a detailed travel plan covering:
1. Trip Overview — Summary of the destination, best time to visit, and travel highlights
2. Day-by-Day Itinerary — Hour-by-hour suggested activities for each day
3. Flight Recommendations — Best airlines, booking tips, and estimated flight times
4. Accommodation Options — Recommended hotels/Airbnbs by neighborhood with price estimates
5. Top Attractions & Activities — Must-see sights aligned with ${interests} interests
6. Dining & Cuisine — Best local restaurants and food experiences
7. Transportation Guide — How to get around (public transit, taxis, rentals)
8. Packing Checklist — Essentials based on destination climate and activities
9. Travel Tips & Safety — Local customs, money tips, and safety advice
10. Budget Estimate — Total estimated cost breakdown for ${travelers} traveler(s)

Format as clear markdown with headers, bullet points, emojis, and daily sections.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-violet-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(270, 70%, 65%)" }}>
            AI Travel Planner
          </h1>
          <p className="text-gray-400">Get a personalized day-by-day itinerary for your perfect trip</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Origin City</label>
              <input value={origin} onChange={e => setOrigin(e.target.value)} required placeholder="e.g. San Francisco" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-violet-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Tokyo, Japan" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-violet-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Start Date</label>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">End Date</label>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Travel Style</label>
              <select value={travelStyle} onChange={e => setTravelStyle(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-400 transition">
                <option value="">Select style</option>
                <option value="Relaxed & Chill">Relaxed & Chill</option>
                <option value="Adventure & Active">Adventure & Active</option>
                <option value="Cultural & Historical">Cultural & Historical</option>
                <option value="Food & Culinary">Food & Culinary</option>
                <option value="Romantic Getaway">Romantic Getaway</option>
                <option value="Family-Friendly">Family-Friendly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Number of Travelers</label>
              <select value={travelers} onChange={e => setTravelers(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-400 transition">
                <option value="">Select</option>
                <option value="Solo">Solo</option>
                <option value="2 people">2 people</option>
                <option value="3-4 people">3-4 people</option>
                <option value="5+ people">5+ people</option>
                <option value="Family with kids">Family with kids</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Interests & Activities</label>
              <input value={interests} onChange={e => setInterests(e.target.value)} required placeholder="e.g. museums, hiking, local markets, nightlife" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-violet-400 transition" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Budget Level</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-400 transition">
                <option value="">Select budget</option>
                <option value="Budget ($50-100/day)">Budget ($50-100/day)</option>
                <option value="Moderate ($100-200/day)">Moderate ($100-200/day)</option>
                <option value="Mid-range ($200-350/day)">Mid-range ($200-350/day)</option>
                <option value="Luxury ($350+/day)">Luxury ($350+/day)</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(270, 70%, 55%)" }}>
            {loading ? "🧠 Planning Your Trip..." : "✨ Generate Travel Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(270, 70%, 65%)" }}>Your Personalized Travel Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
