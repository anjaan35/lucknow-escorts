import { AREA_LIST } from '../data/areas';

const LUCKNOW_FILTER_AREAS = [
  'Aliganj',
  'Mahanagar',
  'Shaheed Path',
  'Ashiyana',
  'Alambagh',
  'Rajajipuram',
];

const GUIDE_SECTIONS = [
  {
    title: 'Thoughtful Companionship in Lucknow',
    paragraphs: [
      'Whether you are visiting Lucknow for business, attending a social gathering, or looking for pleasant company for an evening dinner, our directory helps you discover independently managed adult companionship profiles in one organized place.',
      'Each listing highlights neighborhood availability, spoken languages, and a concise introduction so you can choose company that matches your pace, interests, and schedule.',
    ],
  },
  {
    title: 'Why Use a Transparent Companionship Directory?',
    items: [
      {
        heading: 'Privacy & Discretion',
        text: 'Your browsing stays private without requiring account sign-ups. Direct Call and WhatsApp buttons connect you straight to the contact channel listed on the profile.',
      },
      {
        heading: 'Flexible Scheduling',
        text: 'Connect for dinner outings, corporate hospitality, cultural events, or calm weekend evenings without long-term commitments.',
      },
      {
        heading: 'Clear Profile Information',
        text: 'Review age, neighborhood, and language preferences upfront so communication remains straightforward and respectful from the first message.',
      },
      {
        heading: 'Save Time Across Lucknow',
        text: 'Filter listings by area—from Gomti Nagar and Hazratganj to Indira Nagar and Shaheed Path—to find nearby companions quickly.',
      },
    ],
  },
];

const COMPANIONSHIP_PREFERENCES = [
  { name: 'Lip kiss', count: 16 },
  { name: 'BoDy massage', count: 15 },
  { name: 'Private Conversation', count: 14 },
  { name: 'Oyo', count: 12 },
  { name: 'Blowjob', count: 11 },
  { name: 'Role play', count: 10 },
  { name: 'Girlfriend experience', count: 9 },
  { name: 'Anal', count: 8 },
];

const BOTTOM_FAQS = [
  {
    q: 'About Call Girls in Lucknow',
    a: 'Browse the profiles above, review the location and introduction details, and use the WhatsApp or Call button displayed on the card to communicate directly.',
  },
  {
    q: 'Can solo travelers in Lucknow use this directory?',
    a: 'Yes. Business travelers and visitors staying near Gomti Nagar, Hazratganj, Charbagh, or Shaheed Path often use the directory to arrange polite social or dining company.',
  },
  {
    q: 'Are conversations and arrangements kept private?',
    a: 'Yes. This directory does not collect visitor registrations, and all direct communication happens privately between consenting adults.',
  },
  {
    q: 'What etiquette should visitors follow?',
    a: 'Always communicate clearly, confirm availability and terms directly before meeting, and treat every individual with courtesy and respect.',
  },
];

export default function Footer({ onSelectArea, onNavigate }) {
  const handleAreaFilter = (area) => {
    if (onSelectArea) {
      onSelectArea(area);
    }
    const el = document.getElementById('profiles');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAreaPage = (e, slug) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/${slug}`);
    }
  };

  return (
    <footer className="border-t border-[#F0DCE5] bg-white pt-8 pb-7">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Original Lucknow Directory Overview (SEO & Visitor Info) */}
        <div className="rounded-xl border border-[#EFE2E8] bg-[#FAF7F9] p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#9B1D55] sm:text-lg">
            Independent Adult Companionship Directory in Lucknow
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#5A4E54] sm:text-sm">
            Lucknow Escorts connects visitors across the city with
            independently managed adult profiles in a clean, discreet, and
            privacy-focused format. Browse available listings by neighborhood,
            review profile details and spoken languages, and connect directly
            through authorized Call or WhatsApp channels with mutual respect
            and consent.
          </p>

          {/* Popular Lucknow Areas (Dedicated SEO Pages + Quick Filters) */}
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B1D55]">
              Popular Areas in Lucknow
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {AREA_LIST.map((area) => (
                <a
                  key={area.slug}
                  href={`/${area.slug}`}
                  onClick={(e) => handleAreaPage(e, area.slug)}
                  className="rounded-full border border-[#E9D5DF] bg-white px-3 py-1 text-xs font-semibold text-[#9B1D55] transition-colors hover:border-[#9B1D55] hover:bg-[#FCE7F0]"
                >
                  {area.name}
                </a>
              ))}
              {LUCKNOW_FILTER_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => handleAreaFilter(area)}
                  className="rounded-full border border-[#E9D5DF] bg-white px-3 py-1 text-xs font-medium text-[#5A4E54] transition-colors hover:border-[#9B1D55] hover:bg-[#FCE7F0] hover:text-[#9B1D55]"
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* 18+ & Safety Notice */}
          <p className="mt-4 border-t border-[#EFE2E8] pt-3.5 text-[11px] leading-relaxed text-[#6B5B63]">
            <span className="font-semibold text-[#9B1D55]">
              18+ Notice &amp; Safety:
            </span>{' '}
            This directory is strictly for consenting adults aged 18 and above.
            Profiles are independently managed; always verify details directly
            and never send advance payments without verification.
          </p>
        </div>

        {/* Most-Requested Companionship Preferences Table */}
        <div className="mt-6">
          <div className="border-l-4 border-[#9B1D55] pl-3">
            <h3 className="text-base font-bold text-[#9B1D55] sm:text-lg">
              Most-requested Companionship Preferences in Lucknow
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-[#5A4E54] sm:text-sm">
            Across our 12 listed Lucknow profiles, these are the companionship
            styles offered most often:
          </p>

          <div className="mt-3 overflow-hidden rounded-xl border border-[#EFE2E8] bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FCE7F0] text-[#9B1D55]">
                  <th className="px-4 py-3 font-bold">Companionship Style</th>
                  <th className="px-4 py-3 font-bold">Profiles Offering It</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2E8] text-[#1A1518]">
                {COMPANIONSHIP_PREFERENCES.map((item, idx) => (
                  <tr
                    key={item.name}
                    className={idx % 2 === 1 ? 'bg-[#FAF7F9]' : 'bg-white'}
                  >
                    <td className="px-4 py-3">{item.name}</td>
                    <td className="px-4 py-3 font-medium text-[#5A4E54]">
                      {item.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clean Editorial Guide & Q&A Section */}
        <div className="mt-6 space-y-6 rounded-xl border border-[#EFE2E8] bg-[#FAF7F9] p-5 text-xs leading-relaxed text-[#5A4E54] sm:p-6 sm:text-sm">
          {GUIDE_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3">
              <h3 className="text-base font-bold text-[#9B1D55] sm:text-lg">
                {section.title}
              </h3>

              {section.paragraphs &&
                section.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}

              {section.items && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <div
                      key={item.heading}
                      className="rounded-lg border border-[#EFE2E8] bg-white p-3.5"
                    >
                      <h4 className="font-bold text-[#9B1D55]">
                        {item.heading}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A4E54]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Q&A Block */}
          <div className="border-t border-[#EFE2E8] pt-5">
            <h3 className="text-base font-bold text-[#9B1D55] sm:text-lg">
              Frequently Asked Questions
            </h3>
            <div className="mt-3 space-y-3">
              {BOTTOM_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-lg border border-[#EFE2E8] bg-white p-3.5"
                >
                  <h4 className="font-bold text-[#9B1D55]">{faq.q}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A4E54]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#F4DCE5] pt-5 text-xs text-[#6B5B63] sm:flex-row">
          <p>© 2026 Lucknow Escorts. All Rights Reserved.</p>
          <p className="font-medium uppercase tracking-wider text-[#9B1D55]">
            Lucknow • Adults 18+ Only
          </p>
        </div>
      </div>
    </footer>
  );
}
