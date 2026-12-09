import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';

export default function Hero({ searchQuery, onSearchChange }) {
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('profiles');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="bg-white pt-4 pb-3 sm:pt-6 sm:pb-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B5B63]"
        >
          <a href="#home" className="hover:text-[#9B1D55]">
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <a href="#profiles" className="hover:text-[#9B1D55]">
            Call Girls
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <span>Uttar Pradesh</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#A798A0]" />
          <span className="rounded-full bg-[#FCE7F0] px-2.5 py-0.5 font-semibold text-[#9B1D55]">
            Lucknow
          </span>
        </nav>

        {/* Pill Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center rounded-full border border-[#E9D5DF] bg-white p-1.5 shadow-[0_4px_16px_rgba(155,29,85,0.06)] focus-within:border-[#9B1D55]"
        >
          <Search
            className="ml-3 h-4 w-4 shrink-0 text-[#8B7A82]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Lucknow listings..."
            aria-label="Search Lucknow listings"
            className="w-full bg-transparent px-3 py-1.5 text-sm text-[#1A1518] placeholder-[#8B7A82] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#9B1D55] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7D1443] sm:px-6 sm:text-sm"
          >
            Search
          </button>
        </form>

        {/* Directory Heading & Intro */}
        <div className="mt-6">
          <h1 className="text-2xl font-bold leading-snug text-[#9B1D55] sm:text-3xl">
            Call Girls &amp; Escorts in Lucknow, Uttar Pradesh
          </h1>
          <div className="mt-1.5 h-0.5 w-20 bg-[#9B1D55]" />

          <p className="mt-3.5 text-sm leading-relaxed text-[#5A4E54]">
            Explore independently managed adult companionship listings in{' '}
            <span className="font-semibold text-[#9B1D55]">
              Gomti Nagar, Hazratganj, Indira Nagar, Vibhuti Khand
            </span>{' '}
            and <span className="font-semibold text-[#9B1D55]">Aliganj</span>.
            {expanded && (
              <>
                {' '}
                Each profile displays transparent location, language, and
                direct authorized Call and WhatsApp contact options so you can
                connect discreetly at your convenience.
              </>
            )}
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-1.5 text-xs font-bold text-[#9B1D55] hover:underline"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>
      </div>
    </section>
  );
}
