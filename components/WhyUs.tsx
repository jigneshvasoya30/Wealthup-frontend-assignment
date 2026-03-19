"use client";

export default function WhyUs() {
  const benefits = [
    {
      title: "Personalised Advisor",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Focus on Diversification",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Optimised for Tax-Efficiency",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      image: "https://via.placeholder.com/150"
    }
  ];

  return (
    <section className="py-24 bg-brand-light">
      <div className="container px-6 mx-auto max-w-7xl text-center">
        <h2 className="text-4xl font-extrabold text-brand-dark mb-4">
          Why Your Wealth Grows Faster With WealthUp
        </h2>
        <p className="text-lg text-gray-600 mb-16">
          Everything you need to reach your goals faster and with less stress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group overflow-hidden rounded-3xl border border-white/20 bg-white/40 backdrop-blur-sm"
            >
              <div className="h-48 bg-zinc-200 flex items-center justify-center grayscale opacity-10 group-hover:opacity-20 transition-all">
                  <div className="text-gray-400 font-bold uppercase tracking-widest">{benefit.title} IMAGE</div>
              </div>
              <div className="p-8 text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
