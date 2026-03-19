"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [carPrice, setCarPrice] = useState(20); // in Lakhs
  const [timeToBuy, setTimeToBuy] = useState(5); // in years

  // Simple calculation for dummy values
  const lumpSum = 11.3;
  const monthlySip = 24;

  const goals = [
    { name: "Car", image: "/assets/car.png", active: true },
    { name: "Travel", image: "/assets/travel.png", active: false },
    { name: "Home", image: "/assets/home.png", active: false },
    { name: "Custom", image: null, active: false }
  ];

  return (
    <section className="relative w-full pt-40 pb-32 overflow-hidden hero-gradient min-h-screen">
      <div className="container px-6 mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">

          {/* Left Side: Content */}
          <div className="flex-1 max-w-xl">
            {/* Trusted By */}
            <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 bg-white/40 backdrop-blur-sm border border-white/40 rounded-full shadow-sm">
              <div className="flex -space-x-3">
                {["p1.png", "p2.png", "p3.png"].map((img, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm">
                    <Image
                      src={`/assets/${img}`}
                      alt="User Avatar"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs font-semibold text-gray-400">
                Trusted by over 2,000 users
              </p>
            </div>

            <h1 className="text-7xl font-extrabold leading-[1.1] text-[#1e293b] mb-6">
              Plan your life goals. <span className="text-brand-blue">We'll plan the investments.</span>
            </h1>

            <p className="text-lg text-gray-500 mb-12 max-w-lg leading-relaxed">
              WealthUp helps you achieve goals through personalised goal based investing.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-md mb-12">
              {goals.map((goal) => (
                <div
                  key={goal.name}
                  className={`flex items-center gap-4 p-4 transition-all bg-white/50 backdrop-blur-md border rounded-[32px] shadow-sm ${goal.active ? "border-blue-300 shadow-blue-500/10" : "border-white/60"
                    }`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/50 flex items-center justify-center overflow-hidden p-2">
                    {goal.image ? (
                      <Image
                        src={goal.image}
                        alt={goal.name}
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    ) : (
                      <div className="text-3xl">🎯</div>
                    )}
                  </div>
                  <span className="font-bold text-gray-600 text-lg">{goal.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Horizontal Calculator Card */}
          <div className="w-full lg:w-[700px] mt-12 lg:mt-0 relative">
            {/* Glow behind calculator */}
            <div className="absolute inset-0 bg-blue-400/10 blur-[100px] -z-10" />

            <div className="relative p-12 bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[48px] shadow-2xl shadow-blue-500/10 flex flex-col lg:flex-row gap-12">

              {/* Sliders Side */}
              <div className="flex-1 flex flex-col justify-between py-2">
                <h3 className="text-xl font-bold text-center lg:text-left mb-8 text-gray-600">Buy a car</h3>

                <div className="space-y-10 mb-10">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold text-gray-400">
                      <span>Car price</span>
                      <span className="text-gray-700 text-lg">₹ {carPrice}L</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={carPrice}
                      onChange={(e) => setCarPrice(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-[10px] font-bold text-gray-300">
                      <span>₹ 5L</span>
                      <span>₹ 1cr</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold text-gray-400">
                      <span>Time to buy</span>
                      <span className="text-gray-700 text-lg">{timeToBuy} years</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={timeToBuy}
                      onChange={(e) => setTimeToBuy(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <button className="w-full py-4 font-bold text-blue-800/70 transition-all rounded-full bg-white/80 border border-blue-100/50 shadow-sm flex items-center justify-center gap-3 hover:bg-white/90 group">
                    Let's get your car
                    <Image
                      src="/assets/car.png"
                      alt="Car Icon"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </button>
                </div>
              </div>

              {/* Results Side */}
              <div className="lg:w-[220px] flex flex-col gap-4">
                <div className="flex-1 p-6 bg-white rounded-[32px] border border-blue-50 shadow-sm flex flex-col items-center justify-center text-center">
                  <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-widest">Lump Sum</p>
                  <p className="text-3xl font-black text-[#111827]">₹ {lumpSum}L</p>
                </div>

                <div className="flex items-center justify-center -my-1">
                  <span className="text-[10px] font-bold text-gray-300 uppercase letter tracking-widest">OR</span>
                </div>

                <div className="flex-1 p-6 bg-white rounded-[32px] border border-blue-50 shadow-sm flex flex-col items-center justify-center text-center">
                  <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-widest">Monthly SIP</p>
                  <p className="text-3xl font-black text-[#111827]">₹ {monthlySip}k</p>
                </div>
              </div>

            </div>

            {/* Big Car positioned relative to the calculator */}
            <div className="mt-2 flex justify-center">
              <div className="relative ">
                <Image
                  src="/assets/car.png"
                  alt="Car"
                  width={400}
                  height={800}
                  className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.2)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
