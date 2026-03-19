"use client";

import { useState } from "react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Set Your Goals",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      icon: "🎯"
    },
    {
      title: "Get a Personalised Plan",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      icon: "📊"
    },
    {
      title: "Invest Regularly",
      description: "WealthUp helps you achieve goals through personalised goal based investing.",
      icon: "💸"
    }
  ];

  return (
    <section className="py-24 bg-transparent">
      <div className="container px-6 mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold text-gray-400 mb-4 tracking-[0.2em] uppercase">HOW IT WORKS?</p>
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Three simple steps to financial freedom.</h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Steps List */}
          <div className="flex-1 space-y-6 w-full">
            {steps.map((step, index) => (
              <div
                key={step.title}
                onClick={() => setActiveStep(index)}
                className={`p-10 rounded-[40px] border transition-all cursor-pointer flex flex-col items-start ${
                  activeStep === index 
                  ? "bg-[#1e293b] text-white border-transparent shadow-2xl shadow-blue-900/20 translate-x-4" 
                  : "bg-white/40 border-white/60 text-gray-800 hover:bg-white/60"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${
                    activeStep === index ? "bg-white/10" : "bg-blue-50"
                  }`}>
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold">
                    {step.title}
                  </h3>
                </div>
                <p className={`leading-relaxed text-sm ${
                  activeStep === index ? "opacity-70" : "text-gray-500"
                }`}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Device Mockup */}
          <div className="flex-1 flex justify-center lg:justify-end perspective-1000">
            <div className="relative w-72 h-[550px] bg-zinc-900 rounded-[3.5rem] border-[10px] border-zinc-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden transform rotate-y-[-20deg] rotate-x-[10deg] shadow-blue-500/20">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-zinc-900 rounded-b-3xl z-30" />
               <div className="absolute inset-0 bg-[#f8fafc] flex flex-col">
                  {/* Dummy App UI */}
                  <div className="p-6 pt-12 space-y-8">
                     <div className="h-4 w-1/2 bg-gray-200 rounded-full" />
                     <div className="space-y-4">
                        <div className="h-32 w-full bg-blue-500/10 rounded-3xl border border-blue-100" />
                        <div className="h-20 w-full bg-white rounded-3xl border border-gray-100 shadow-sm" />
                     </div>
                     <div className="space-y-3 pt-4">
                        <div className="h-2 w-full bg-gray-100 rounded-full" />
                        <div className="h-2 w-full bg-gray-100 rounded-full" />
                        <div className="h-2 w-3/4 bg-gray-100 rounded-full" />
                     </div>
                  </div>
                  <div className="mt-auto p-6 border-t border-gray-100 bg-white">
                      <div className="h-10 w-full bg-[#1e293b] rounded-2xl" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
