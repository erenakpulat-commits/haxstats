export default function Home() {
  return (
    <main className="min-h-screen bg-[#071426] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-5xl font-black text-red-500">
              HAXSTATS
            </h1>

            <p className="text-slate-400 mt-2">
              Haxball Analytics Platform
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="/matches"
              className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl"
            >
              Matches
            </a>

            <a
              href="/rankings"
              className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl"
            >
              Rankings
            </a>

            <a
              href="/players"
              className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-xl"
            >
              Players
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          
          <div className="bg-[#0d1b2f] rounded-2xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              Matches
            </h2>

            <p className="text-slate-400">
              Browse all replay analyses, goals, penalties and match reports.
            </p>
          </div>

          <div className="bg-[#0d1b2f] rounded-2xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              Rankings
            </h2>

            <p className="text-slate-400">
              Goal scorers, assists, saves, MVP rankings and more.
            </p>
          </div>

          <div className="bg-[#0d1b2f] rounded-2xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">
              Players
            </h2>

            <p className="text-slate-400">
              Player profiles, heatmaps, ratings and detailed statistics.
            </p>
          </div>

        </div>
      </div>
    </main>
  )
}