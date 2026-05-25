const matches = [
  {
    id: 1,
    red: 2,
    blue: 2,
    pensRed: 4,
    pensBlue: 2,
    winner: "Red",
    date: "25 May 2026",
    stadium: "UFEG Real Soccer",
  },

  {
    id: 2,
    red: 3,
    blue: 0,
    pensRed: 0,
    pensBlue: 0,
    winner: "Red",
    date: "25 May 2026",
    stadium: "UFEG Real Soccer",
  },
]

export default function MatchesPage() {
  return (
    <main className="min-h-screen bg-[#071426] text-white p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-black mb-10 text-red-500">
          MATCHES
        </h1>

        <div className="grid gap-6">

          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-[#0d1b2f] border border-slate-800 rounded-2xl p-6 hover:border-red-500 transition"
            >

              <div className="flex items-center justify-between">

                <div>
                  <div className="text-slate-400 text-sm mb-2">
                    {match.date}
                  </div>

                  <div className="text-xl font-bold">
                    {match.stadium}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-slate-400">
                    Winner
                  </div>

                  <div className="text-red-400 font-bold">
                    {match.winner}
                  </div>
                </div>

              </div>

              <div className="flex items-center justify-center gap-10 mt-8">

                <div className="text-4xl font-black text-red-500">
                  RED
                </div>

                <div className="text-center">
                  <div className="text-6xl font-black">
                    {match.red}:{match.blue}
                  </div>

                  <div className="text-slate-400 mt-2">
                    Penalties {match.pensRed}:{match.pensBlue}
                  </div>
                </div>

                <div className="text-4xl font-black text-blue-500">
                  BLUE
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </main>
  )
}