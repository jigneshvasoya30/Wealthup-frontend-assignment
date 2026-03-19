"use client";

export default function MultipleWays() {
  const iconWays = [
    { title: "Stock", icon: "📈", color: "bg-blue-900" },
    { title: "Gold", icon: "💎", color: "bg-white" },
    { title: "Real Estate", icon: "🏢", color: "bg-white" }
  ];

  const detailWays = [
    {
      title: "Stock Portfolio",
      description: "Plan your life goals. We'll plan the investments.",
      color: "bg-[#1e293b]",
      textColor: "text-white"
    },
    {
      title: "Gold",
      description: "Plan your life goals. We'll plan the investments.",
      color: "bg-white/80",
      textColor: "text-gray-800"
    },
    {
      title: "Real Estate Planning",
      description: "Plan your life goals. We'll plan the investments.",
      color: "bg-blue-100/50",
      textColor: "text-gray-800"
    }
  ];

  return (
    <section className="py-24 bg-transparent relative">
      <div className="container px-6 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">
            Multiple ways to grow your wealth
          </h2>
          <p className="text-lg text-gray-500">
            Everything you need to reach your goals faster and with less stress.
          </p>
        </div>

        {/* Icon Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {iconWays.map((way) => (
            <div
              key={way.title}
              className={`flex items-center justify-center p-8 rounded-[32px] shadow-xl shadow-blue-500/5 border border-white/40 ${way.color} ${way.title === "Stock" ? "text-white rotate-[-15deg] translate-y-4" : "text-gray-800"}`}
            >
              <div className="text-4xl mr-4">{way.icon}</div>
              <span className="font-bold text-xl">{way.title}</span>
            </div>
          ))}
        </div>

        {/* Detail Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {detailWays.map((way) => (
            <div
              key={way.title}
              className={`p-10 rounded-[40px] border border-white/60 shadow-2xl shadow-blue-500/5 flex flex-col ${way.color} ${way.textColor}`}
            >
              <h3 className="text-xl font-bold mb-4">{way.title}</h3>
              <p className="opacity-70 text-sm leading-relaxed mb-8">
                {way.description}
              </p>
              <button className="mt-auto font-bold flex items-center gap-2 group">
                Learn more <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
