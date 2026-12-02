import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const FAQ_ITEMS = [
  {
    question: 'What is Lucknow Escorts?',
    answer:
      'Lucknow Escorts is an informational adult companionship directory designed to present independently managed profiles in a structured, discreet format. The platform does not act as an agency or intermediary and does not manage personal arrangements.',
  },
  {
    question: 'How can I explore profiles?',
    answer:
      'You can browse the Available Profiles section on this page to view profile summaries, listed locations, languages, and any authorized contact options. Currently, the directory displays clearly marked demonstration profiles.',
  },
  {
    question: 'Are all profiles verified?',
    answer:
      'No. Not all profiles or details are independently verified by the platform. Where age or availability is shown, it reflects information submitted by the profile owner and marked according to the platform’s review status. Visitors should exercise personal judgment and never assume unstated guarantees.',
  },
  {
    question: 'How is my privacy protected?',
    answer:
      'This directory is built to minimize data collection. Browsing profiles does not require creating an account or submitting personal details, and direct contact links connect you straight to the channel authorized by the profile owner.',
  },
  {
    question: 'Are all listed individuals adults?',
    answer:
      'Participation in the directory is strictly limited to consenting adults aged 18 and above. Any listing suspected of violating adult-only requirements is subject to immediate removal.',
  },
  {
    question: 'How can a profile owner request removal?',
    answer:
      'A profile owner or authorized representative can submit a removal request through the Contact section below by selecting the Profile Removal Request option or emailing the listed administrative placeholder address with the profile ID.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [sectionRef, isVisible] = useReveal();

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="border-t border-white/5 bg-[#101010] py-20 sm:py-24 lg:py-28"
    >
      <div
        className={`mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B779]">
            Clarity &amp; Transparency
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#D6B779]/50 bg-[#191919]'
                    : 'border-white/10 bg-[#191919]/50 hover:border-[#D6B779]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-lg font-semibold tracking-wide text-white sm:text-xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#D6B779] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/5 px-6 pt-4 pb-5 text-sm leading-relaxed text-[#A7A7A7]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
