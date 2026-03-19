import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BackedBy from "@/components/BackedBy";
import MultipleWays from "@/components/MultipleWays";
import WhyUs from "@/components/WhyUs";
import CTASection from "@/components/CTASection";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <BackedBy />
        <MultipleWays />
        <WhyUs />
        <CTASection />
        <HowItWorks />
      </main>
      <footer className="py-12 bg-white border-t border-gray-100 text-center text-gray-400 text-sm">
        <div className="container px-6 mx-auto max-w-7xl">
          <p>© 2026 WealthUp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
