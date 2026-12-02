import { ShieldCheck, Lock, Eye, ArrowRight } from 'lucide-react';

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: '18+ Adults Only' },
  { icon: Lock, label: 'Privacy Conscious' },
  { icon: Eye, label: 'Transparent Profiles' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-gradient-to-br from-[#FFF5F9] via-white to-[#FDF0F5]"
    >
      {/* Subtle Rose-Pink Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[440px] w-[440px] rounded-full bg-[#F9D5E2]/60 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-[300px] w-[300px] rounded-full bg-[#FCE7F0]/70 blur-[100px]"
      />

      {/* Hero Content + Visual Showcase */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial Copy with Playfair Display Hero Font */}
          <div className="lg:col-span-6">
            <div className="animate-fade-up mb-5 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#D84B7E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D84B7E]">
                Lucknow • Discreet Directory
              </span>
            </div>

            <h1
              style={{ fontFamily: 'var(--font-hero)' }}
              className="animate-fade-up text-4xl font-bold leading-[1.12] tracking-tight text-[#1A1518] sm:text-5xl lg:text-[3.5rem]"
            >
              Lucknow Escorts –{' '}
              <span className="italic font-semibold text-[#D84B7E]">
                Your Private Space
              </span>
            </h1>

            <p
              style={{ fontFamily: 'var(--font-hero)' }}
              className="animate-fade-up-delay-1 mt-5 max-w-xl text-lg font-medium leading-relaxed text-[#3A2D34] sm:text-xl"
            >
              Discover a premium adult companionship directory in Lucknow,
              designed around privacy, transparency and personal choice.
            </p>

            <p className="animate-fade-up-delay-2 mt-3.5 max-w-lg text-sm leading-relaxed text-[#6B5B63] sm:text-base">
              Explore independently managed adult profiles, view their
              information and connect directly where contact has been
              authorized.
            </p>

            {/* Primary CTA */}
            <div className="animate-fade-up-delay-2 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#profiles"
                className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#D84B7E] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#C0386A] hover:shadow-[0_10px_25px_rgba(216,75,126,0.28)]"
              >
                <span>Explore Profiles</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Trust Information Row */}
            <div className="animate-fade-up-delay-3 mt-10 border-t border-[#F4DCE5] pt-6">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 text-[#D84B7E]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B5B63]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Attractive Editorial Image Collage */}
          <div className="animate-fade-up-delay-1 lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
              {/* Featured Tall Portrait 1 */}
              <a
                href="#profiles"
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-white bg-[#FDF2F6] shadow-[0_18px_42px_rgba(216,75,126,0.16)]"
              >
                <img
                  src="/images/profile-1.jpg"
                  alt="Featured companion profile in Lucknow"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1518]/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="font-serif text-lg font-semibold text-white sm:text-xl">
                    Ananya
                  </p>
                  <p className="text-[11px] text-[#FFD6E5]">
                    Gomti Nagar, Lucknow
                  </p>
                </div>
              </a>

              {/* Stacked Right Column: Portrait 2 + Lounge Atmosphere */}
              <div className="flex flex-col gap-3.5 sm:gap-5">
                <a
                  href="#profiles"
                  className="group relative aspect-[4/4.2] overflow-hidden rounded-2xl border-2 border-white bg-[#FDF2F6] shadow-[0_18px_42px_rgba(216,75,126,0.16)]"
                >
                  <img
                    src="/images/profile-2.jpg"
                    alt="Featured companion profile in Hazratganj, Lucknow"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1518]/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="font-serif text-lg font-semibold text-white sm:text-xl">
                      Meera
                    </p>
                    <p className="text-[11px] text-[#FFD6E5]">
                      Hazratganj, Lucknow
                    </p>
                  </div>
                </a>

                <div className="relative flex-1 overflow-hidden rounded-2xl border-2 border-white bg-[#FDF2F6] shadow-[0_14px_34px_rgba(216,75,126,0.12)] min-h-[110px]">
                  <img
                    src="/images/hero-bg.jpg"
                    alt="Private luxury lounge in Lucknow"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-[#1A1518]/45" />
                  <div className="absolute inset-0 flex items-center justify-center p-3 text-center">
                    <span className="font-serif text-sm font-semibold tracking-wider text-white sm:text-base">
                      Private &amp; Discreet
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
