"use client";

import Image from "next/image";

export default function BackedBy() {
  const partners = [
    { name: "Registered Advisor", logo: "/assets/1.png", width: 80, height: 40 },
    { name: "DPIIT", logo: "/assets/2.png", width: 120, height: 40 },
    { name: "Startup India", logo: "/assets/2.png", width: 120, height: 40 },
    { name: "Nvidia", logo: "/assets/3.png", width: 100, height: 30 },
    { name: "Razorpay", logo: "/assets/4.png", width: 120, height: 35 },
    { name: "AMFI", logo: "/assets/5.png", width: 90, height: 40 },
    { name: "Wadhwani Foundation", logo: "/assets/6.png", width: 110, height: 40 }
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="container px-6 mx-auto max-w-7xl">
        <div className="bg-[#eff8ff] border border-[#c9e7ff]/60 rounded-[48px] p-10 md:p-14 shadow-sm">
          <p className="text-center text-[15px] font-bold text-[#1e3a8a] mb-12 tracking-wide">
            Backed By
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-14 gap-y-10">
            {partners.map((partner, index) => (
              <div key={`${partner.name}-${index}`} className="flex items-center justify-center min-w-[100px]">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
