import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Available Profiles', href: '#profiles' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#F4C6D7] shadow-[0_6px_24px_rgba(216,75,126,0.08)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-[#F8DCE6]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8 sm:py-4 lg:px-10"
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          className="group flex flex-col leading-none focus:outline-none"
        >
          <span className="font-serif text-lg font-semibold tracking-[0.2em] text-[#1A1518] transition-colors duration-300 group-hover:text-[#D84B7E] sm:text-2xl">
            LUCKNOW ESCORTS
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[#D84B7E] sm:text-[10px]">
            Your Private Space
          </span>
        </a>

        {/* Right: Navigation Links & CTA (No Burger Icon) */}
        <div className="flex items-center gap-6 lg:gap-8">
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium tracking-wide text-[#6B5B63] transition-colors duration-200 hover:text-[#D84B7E]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#profiles"
            className="inline-flex items-center justify-center rounded-sm bg-[#D84B7E] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#C0386A] hover:shadow-[0_6px_20px_rgba(216,75,126,0.28)] sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
          >
            Explore Profiles
          </a>
        </div>
      </nav>
    </header>
  );
}
