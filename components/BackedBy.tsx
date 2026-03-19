"use client";

import Image from "next/image";

export default function BackedBy() {
  const partners = [
    { name: "DPIIT", logo: "/assets/1.png" }, // Using logo for now as fallback
    { name: "#startupindia", logo: "/assets/2.png" },
    { name: "Nvidia", logo: "/assets/logo.png" },
    { name: "Razorpay", logo: "/assets/3.png" },
    { name: "Amex", logo: "/assets/4.png" },
    { name: "Wadhwani Foundation", logo: "/assets/5.png" }
  ];

  return (
    <section className="py-16 bg-transparent">
      <div className="container px-6 mx-auto max-w-7xl">
        <p className="text-center text-[10px] font-bold text-gray-400 mb-12 tracking-[0.2em] uppercase">
          Backed By
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-20 opacity-30 grayscale contrast-125">
          {partners.map((partner) => (
            <div key={partner.name} className="flex items-center gap-2">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={100}
                height={100}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
