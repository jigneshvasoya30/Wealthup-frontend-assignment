"use client";

export default function CTASection() {
  return (
    <section className="py-24 container px-6 mx-auto max-w-7xl">
      <div className="relative overflow-hidden glass-card rounded-3xl p-12 lg:p-20 flex flex-col items-center text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 blur-3xl -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/50 blur-3xl -ml-20 -mb-20" />
        
        <h2 className="text-4xl font-extrabold text-brand-dark mb-6 relative z-10">
          Your Goals Deserve a Plan
        </h2>
        <p className="text-lg text-gray-600 mb-10 max-w-lg relative z-10">
          Stop guessing and start building your future today with a personalised investment strategy.
        </p>
        
        <button className="relative z-10 px-10 py-5 bg-brand-blue text-white font-bold rounded-full shadow-lg shadow-blue-500/20 hover:scale-105 transition-all">
          Get Started with a Plan →
        </button>
      </div>
    </section>
  );
}
