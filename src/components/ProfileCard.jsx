import { MapPin, Languages, Clock, Phone, MessageCircle } from 'lucide-react';

export default function ProfileCard({ profile }) {
  const {
    displayName,
    image,
    imageAlt,
    age,
    ageVerified,
    location,
    languages,
    availabilityStatus,
    availabilityVerified,
    introduction,
    authorizedPhone,
    authorizedWhatsApp,
  } = profile;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#F3C8D8] bg-white shadow-[0_6px_24px_rgba(216,75,126,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D84B7E] hover:shadow-[0_14px_34px_rgba(216,75,126,0.14)]">
      {/* Consistent 3:4 Aspect Ratio Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FDF2F6]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1518]/80 via-transparent to-transparent" />

        {/* Name & Age Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
            <h3 className="font-serif text-lg font-semibold leading-tight tracking-wide text-white sm:text-2xl">
              {displayName}
            </h3>
            {ageVerified && age && (
              <span className="shrink-0 text-[11px] font-medium text-[#FFD6E5] sm:text-sm">
                Age {age}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div className="space-y-2.5">
          {/* Metadata Rows */}
          <div className="space-y-1.5 border-b border-[#F8E4EC] pb-2.5 text-[11px] text-[#6B5B63] sm:text-xs">
            <div className="flex items-start gap-1.5 sm:items-center sm:gap-2">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#D84B7E] sm:mt-0 sm:h-3.5 sm:w-3.5" />
              <span className="line-clamp-1">{location}</span>
            </div>

            <div className="flex items-start gap-1.5 sm:items-center sm:gap-2">
              <Languages className="mt-0.5 h-3 w-3 shrink-0 text-[#D84B7E] sm:mt-0 sm:h-3.5 sm:w-3.5" />
              <span className="line-clamp-1">{languages.join(', ')}</span>
            </div>

            {availabilityVerified && availabilityStatus && (
              <div className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                <Clock className="mt-0.5 h-3 w-3 shrink-0 text-[#D84B7E] sm:mt-0 sm:h-3.5 sm:w-3.5" />
                <span className="line-clamp-1 font-medium text-[#1A1518]">
                  {availabilityStatus}
                </span>
              </div>
            )}
          </div>

          {/* Short Introduction */}
          <p className="line-clamp-3 text-xs leading-relaxed text-[#6B5B63] sm:text-sm">
            {introduction}
          </p>
        </div>

        {/* Call & WhatsApp Buttons on Every Card */}
        <div className="mt-3.5 flex flex-col gap-2 pt-1 sm:mt-5 sm:flex-row sm:gap-2.5">
          <a
            href={`tel:${authorizedPhone}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#D84B7E] bg-white px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D84B7E] transition-all duration-200 hover:bg-[#D84B7E] hover:text-white sm:px-4 sm:py-2.5 sm:text-xs"
          >
            <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Call</span>
          </a>

          <a
            href={`https://wa.me/${authorizedWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#D84B7E] px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 hover:bg-[#C0386A] sm:px-4 sm:py-2.5 sm:text-xs"
          >
            <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
