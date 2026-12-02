import { useState } from 'react';
import { Mail, MessageSquare, UserX, HelpCircle, CheckCircle2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const [sectionRef, isVisible] = useReveal();
  const [inquiryType, setInquiryType] = useState('general');
  const [profileId, setProfileId] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
    setProfileId('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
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
            Administrative Desk
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A7A7A7] sm:text-base">
            Reach out for general directory questions or to submit a profile
            removal request.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Placeholder Channels & Options */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#D6B779]/20 bg-[#101010] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B779]/30 bg-[#191919] text-[#D6B779]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-white">
                    Contact Email
                  </h3>
                  <p className="mt-1 text-sm text-[#D6B779]">
                    contact@example-directory.placeholder
                  </p>
                  <p className="mt-1 text-xs text-[#A7A7A7]">
                    Placeholder administrative email address.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#D6B779]/20 bg-[#101010] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6B779]/30 bg-[#191919] text-[#D6B779]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-white">
                    WhatsApp Business Contact
                  </h3>
                  <p className="mt-1 text-sm text-[#D6B779]">
                    +91 00000 00000 (Placeholder)
                  </p>
                  <p className="mt-1 text-xs text-[#A7A7A7]">
                    Placeholder business messaging channel for directory support.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                onClick={() => {
                  setInquiryType('removal');
                  setSubmitted(false);
                }}
                className={`flex items-start gap-3.5 rounded-xl border p-5 text-left transition-all duration-200 ${
                  inquiryType === 'removal'
                    ? 'border-[#D6B779] bg-[#191919]'
                    : 'border-white/10 bg-[#101010] hover:border-[#D6B779]/40'
                }`}
              >
                <UserX className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B779]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Profile Removal Request
                  </p>
                  <p className="mt-1 text-xs text-[#A7A7A7]">
                    Request takedown or updates for an existing listing.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setInquiryType('general');
                  setSubmitted(false);
                }}
                className={`flex items-start gap-3.5 rounded-xl border p-5 text-left transition-all duration-200 ${
                  inquiryType === 'general'
                    ? 'border-[#D6B779] bg-[#191919]'
                    : 'border-white/10 bg-[#101010] hover:border-[#D6B779]/40'
                }`}
              >
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B779]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    General Inquiry
                  </p>
                  <p className="mt-1 text-xs text-[#A7A7A7]">
                    Questions regarding directory guidelines or privacy.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="rounded-xl border border-[#D6B779]/25 bg-[#101010] p-7 sm:p-9 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#D6B779]" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                  Request Preview Recorded
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A7A7A7]">
                  This demonstration frontend has validated your{' '}
                  {inquiryType === 'removal'
                    ? 'profile removal request'
                    : 'general inquiry'}
                  . Connect a live backend or mail endpoint before production use.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-sm border border-[#D6B779]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B779] transition-colors hover:bg-[#D6B779] hover:text-[#101010]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#A7A7A7]">
                    Inquiry Type
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setInquiryType('general')}
                      className={`rounded-sm border px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                        inquiryType === 'general'
                          ? 'border-[#D6B779] bg-[#D6B779]/15 text-[#D6B779]'
                          : 'border-white/10 bg-[#191919] text-[#A7A7A7] hover:border-white/25'
                      }`}
                    >
                      General Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType('removal')}
                      className={`rounded-sm border px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                        inquiryType === 'removal'
                          ? 'border-[#D6B779] bg-[#D6B779]/15 text-[#D6B779]'
                          : 'border-white/10 bg-[#191919] text-[#A7A7A7] hover:border-white/25'
                      }`}
                    >
                      Profile Removal
                    </button>
                  </div>
                </div>

                {inquiryType === 'removal' && (
                  <div>
                    <label
                      htmlFor="profile-id"
                      className="block text-xs font-medium uppercase tracking-[0.18em] text-[#A7A7A7]"
                    >
                      Profile ID / Reference
                    </label>
                    <input
                      id="profile-id"
                      type="text"
                      value={profileId}
                      onChange={(e) => setProfileId(e.target.value)}
                      placeholder="e.g. LKO-DEMO-01"
                      className="mt-2 w-full rounded-sm border border-white/10 bg-[#191919] px-4 py-3 text-sm text-white placeholder-[#A7A7A7]/50 focus:border-[#D6B779] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-[#A7A7A7]"
                  >
                    Your Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-sm border border-white/10 bg-[#191919] px-4 py-3 text-sm text-white placeholder-[#A7A7A7]/50 focus:border-[#D6B779] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-[#A7A7A7]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      inquiryType === 'removal'
                        ? 'Please include details verifying ownership or authorization for removal.'
                        : 'How may we assist you?'
                    }
                    className="mt-2 w-full resize-none rounded-sm border border-white/10 bg-[#191919] px-4 py-3 text-sm text-white placeholder-[#A7A7A7]/50 focus:border-[#D6B779] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#D6B779] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#101010] transition-all duration-300 hover:bg-[#E6CFA0]"
                >
                  {inquiryType === 'removal'
                    ? 'Submit Removal Request'
                    : 'Send Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
