import { useReveal } from '../hooks/useReveal';

export default function About() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-[#F6E2EA] bg-[#FFF8FA] py-16 sm:py-24"
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Image Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-xl border border-[#F3C8D8] bg-white p-2.5 shadow-[0_18px_45px_rgba(216,75,126,0.1)]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                <img
                  src="/images/about-editorial.svg"
                  alt="Architectural luxury editorial illustration representing Lucknow Escorts"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#D84B7E]" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D84B7E]">
                About the Directory
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-wide text-[#1A1518] sm:text-4xl lg:text-5xl">
              Your Privacy, Your Choice
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6B5B63] sm:text-lg">
              <p>
                Lucknow Escorts is designed as a discreet adult companionship
                directory where visitors can explore independently managed
                profiles and access transparent information.
              </p>
              <p>
                We prioritize adult-only participation, consent, profile
                authenticity and privacy-conscious communication.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#F4DCE5] pt-7 sm:grid-cols-3">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D84B7E]">
                  Discreet
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5B63]">
                  Minimalist presentation built for private browsing.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D84B7E]">
                  Independent
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5B63]">
                  Profiles remain managed by their respective owners.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D84B7E]">
                  Consent-Led
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5B63]">
                  Only explicitly authorized contact channels are displayed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
