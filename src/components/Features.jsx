import { Lock, ShieldCheck, FileText, PhoneCall } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const FEATURES = [
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Respect for personal information.',
  },
  {
    icon: ShieldCheck,
    title: 'Adult-Only Directory',
    description: 'Strictly 18+ participation.',
  },
  {
    icon: FileText,
    title: 'Transparent Information',
    description: 'Clear and accurate profile details.',
  },
  {
    icon: PhoneCall,
    title: 'Direct Communication',
    description: 'Authorized contact options.',
  },
];

export default function Features() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="border-t border-[#F6E2EA] bg-white py-16 sm:py-24"
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D84B7E]">
            Our Principles
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-wide text-[#1A1518] sm:text-4xl">
            Why Choose Us
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-xl border border-[#F3C8D8] bg-[#FFF8FA] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D84B7E] hover:bg-white hover:shadow-[0_12px_30px_rgba(216,75,126,0.1)]"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#F3C8D8] bg-white text-[#D84B7E] transition-colors duration-300 group-hover:bg-[#D84B7E] group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-serif text-xl font-semibold tracking-wide text-[#1A1518]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5B63]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
