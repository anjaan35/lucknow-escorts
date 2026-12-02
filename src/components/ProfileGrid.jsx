import { DEMO_PROFILES } from '../data/profiles';
import { useReveal } from '../hooks/useReveal';
import ProfileCard from './ProfileCard';

export default function ProfileGrid() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="profiles"
      ref={sectionRef}
      className="relative border-t border-[#F6E2EA] bg-white py-16 sm:py-24"
    >
      <div
        className={`mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D84B7E]">
            Explore Your Choice
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-wide text-[#1A1518] sm:text-4xl lg:text-5xl">
            Explore Our Profiles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5B63] sm:text-base">
            Browse independently managed profiles and their publicly authorized
            information.
          </p>
        </div>

        {/* Responsive Grid: 2 columns per row on mobile/tablet, 3 on desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {DEMO_PROFILES.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>
      </div>
    </section>
  );
}
