import { useReveal } from '../hooks/useReveal';

const STEPS = [
  {
    number: '01',
    title: 'Explore Profiles',
    description: 'Browse the available adult profiles.',
  },
  {
    number: '02',
    title: 'Review Details',
    description: 'Check profile information and contact preferences.',
  },
  {
    number: '03',
    title: 'Connect Directly',
    description: 'Use the authorized contact method displayed on the profile.',
  },
];

export default function HowItWorks() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="border-t border-white/5 bg-[#191919]/45 py-20 sm:py-24 lg:py-28"
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B779]">
            Simple &amp; Direct
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative rounded-xl border border-[#D6B779]/20 bg-[#101010] p-8 transition-colors duration-300 hover:border-[#D6B779]/45"
            >
              <span className="font-serif text-4xl font-semibold tracking-wider text-[#D6B779]/85">
                {step.number}
              </span>
              <div className="mt-4 h-px w-12 bg-[#D6B779]/40" />
              <h3 className="mt-5 font-serif text-2xl font-semibold tracking-wide text-white">
                {step.number} – {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A7A7A7]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
