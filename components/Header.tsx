import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 mx-auto max-w-7xl">
      <div className="flex items-center gap-2">
        <Image
          src="/assets/logo.png"
          alt="WealthUp Logo"
          width={120}
          height={30}
          className="object-contain logo-gray-tint"
        />
      </div>
      <Link
        href="/login"
        className="px-10 py-3 font-semibold transition-all bg-white/60 backdrop-blur-sm border border-blue-200 rounded-full shadow-lg shadow-blue-500/10 text-brand-dark hover:bg-white/80"
      >
        Login
      </Link>
    </header>
  );
}
