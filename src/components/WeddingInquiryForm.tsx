import React, { useEffect, useRef, useState } from "react";
import { Calendar, Users, Phone, Mail, User, MessageSquare, Send, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { trackAdsConversion } from "../utils/analytics";
import { NOT_BLANK_PATTERN, PHONE_HINT, PHONE_PATTERN, localToday } from "../utils/enquiryForm";

interface WeddingFormData {
  fullName: string;
  phone: string;
  email: string;
  weddingDate: string;
  guestCount: string;
  message: string;
}

export default function WeddingInquiryForm() {
  const [formData, setFormData] = useState<WeddingFormData>({
    fullName: "",
    phone: "",
    email: "",
    weddingDate: "",
    guestCount: "50-70",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Set after mount: the page is prerendered, so a date computed during render would be the build date.
  useEffect(() => setMinDate(localToday()), []);

  // The confirmation is much shorter than the form, so on a phone it would otherwise sit above the screen.
  useEffect(() => {
    if (!submitted) return;
    rootRef.current?.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const constructWhatsAppMessage = (data: WeddingFormData) => {
    return `Hello Casa De Bello Whispering Pines! I am inquiring about hosting a destination wedding:
• Couple/Host Name: ${data.fullName || "Not provided"}
• Mobile / WhatsApp: ${data.phone || "Not provided"}
• Email: ${data.email || "Not provided"}
• Tentative Wedding Date: ${data.weddingDate || "To be decided"}
• Estimated Guests: ${data.guestCount}
• Special Requirements: ${data.message || "Please share availability, buyout packages, and custom culinary options."}

I look forward to discussing the bridal villa allocation and customized wedding proposal.`;
  };

  const whatsAppUrl = () => `https://wa.me/917505029696?text=${encodeURIComponent(constructWhatsAppMessage(formData))}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Track conversion in Google Ads / GTM
    trackAdsConversion("generate_lead", "wedding", "wedding_proposal_submission", {
      method: "proposal_form",
      conversion_type: "whatsapp",
    });

    // Open WhatsApp inside the tap itself: phone browsers can block a window opened later from a timer.
    window.open(whatsAppUrl(), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div ref={rootRef} id="wedding-inquiry" className="relative scroll-mt-24">
      {/* Editorial Container with Subtle Alabaster Texture & Hairline Border */}
      <div className="bg-white border border-[#0E2C21]/10 rounded-sm p-6 sm:p-10 lg:p-12 shadow-md relative overflow-hidden">
        {/* Decorative Golden Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0E2C21] via-[#B0966D] to-[#0E2C21]" />

        {submitted ? (
          <div className="py-10 text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 bg-[#0E2C21]/10 rounded-full flex items-center justify-center mx-auto text-[#0E2C21]">
              <Send className="w-8 h-8 text-[#0E2C21]" />
            </div>

            <div className="space-y-3 max-w-lg mx-auto">
              <span className="font-sans text-xs text-[#B0966D] uppercase tracking-[0.2em] font-semibold block">
                One Last Step
              </span>
              <h3 ref={headingRef} tabIndex={-1} className="font-display text-2xl sm:text-3xl font-medium text-[#0E2C21] focus:outline-none">
                Press Send in WhatsApp, {formData.fullName || "Guest"}
              </h3>
              <p className="text-sm text-[#2C3531]/80 leading-relaxed font-sans">
                Your wedding details are filled in and ready in WhatsApp. They reach our event desk only once you press Send there. If WhatsApp did not open, use the button below.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* A button, not a wa.me link: GTM counts wa.me link clicks, and this lead was already counted on submit. */}
              <button
                type="button"
                onClick={() => window.location.assign(whatsAppUrl())}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#0E2C21] hover:bg-[#193F30] text-white text-xs font-sans uppercase tracking-[0.1em] font-semibold transition-colors cursor-pointer duration-300 shadow-sm"
              >
                <svg className="w-4 h-4 shrink-0 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.554 4.1 1.523 5.823L0 24l6.344-1.498A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.792 9.792 0 01-5.002-1.374l-.359-.213-3.765.889.953-3.676-.234-.376A9.794 9.794 0 012.182 12C2.182 6.574 6.574 2.182 12 2.182S21.818 6.574 21.818 12 17.426 21.818 12 21.818z"/></svg>
                <span>Open WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#0E2C21]/20 hover:border-[#0E2C21] text-[#0E2C21] text-xs font-sans uppercase tracking-[0.1em] font-semibold transition-all duration-200"
              >
                Edit My Details
              </button>
            </div>

            {/* Host Perks Banner in Confirmation */}
            <div className="bg-[#FAF9F6] border border-[#8A6F4A]/30 rounded-sm p-5 max-w-md mx-auto text-left flex items-start gap-3.5">
              <Sparkles className="w-5 h-5 text-[#7A6038] shrink-0 mt-0.5" />
              <div>
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#0E2C21] font-bold block mb-1">
                  Host Direct Perks Applied
                </span>
                <p className="text-sm text-[#2C3531]/80 leading-relaxed">
                  Direct inquiries receive priority bridal villa allocation and a complimentary on-site menu tasting session.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="fullName" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                  Full Name <span className="text-[#C27847]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2C3531]/40">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    pattern={NOT_BLANK_PATTERN}
                    title="Please enter a name."
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Radhika Sharma & Vikram Mehta"
                    className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] placeholder:text-[#2C3531]/40 focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors"
                  />
                </div>
              </div>

              {/* Mobile / WhatsApp Number */}
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                  Mobile / WhatsApp Number <span className="text-[#C27847]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2C3531]/40">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    pattern={PHONE_PATTERN}
                    title={PHONE_HINT}
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] placeholder:text-[#2C3531]/40 focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors font-sans"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                  Email Address <span className="text-[#C27847]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2C3531]/40">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="host@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] placeholder:text-[#2C3531]/40 focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors"
                  />
                </div>
              </div>

              {/* Tentative Wedding Date */}
              <div className="space-y-2">
                <label htmlFor="weddingDate" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                  Tentative Wedding Date <span className="text-[#C27847]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2C3531]/40">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    type="date"
                    id="weddingDate"
                    name="weddingDate"
                    required
                    min={minDate}
                    value={formData.weddingDate}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Estimated Guest Count */}
            <div className="space-y-2">
              <label htmlFor="guestCount" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                Estimated Guest Count <span className="text-[#C27847]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2C3531]/40">
                  <Users className="w-4 h-4" />
                </div>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors appearance-none cursor-pointer"
                >
                  <option value="30-50">30 – 50 Guests (Intimate Villa & Orchard Gathering)</option>
                  <option value="50-70">50 – 70 Guests (Complete Estate Buyout · Recommended)</option>
                  <option value="70-100">70 – 100 Guests (Full Lawns & Extended Celebrations)</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#2C3531]/50 text-xs">
                  ▼
                </div>
              </div>
            </div>

            {/* Message / Specific Requirements */}
            <div className="space-y-2">
              <label htmlFor="message" className="block text-xs font-sans uppercase tracking-wider text-[#0E2C21] font-semibold">
                Message / Specific Requirements
              </label>
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your ceremonial vision: specific ritual dates, preferred services (Decoration & Lighting, Menu Creation, Spa & Wellness, Pre-Bridal Beauty, Wedding Cake), or bridal villa allocation..."
                  className="w-full p-3.5 bg-[#FAF9F6] border border-[#0E2C21]/15 rounded-sm text-sm text-[#2C3531] placeholder:text-[#2C3531]/40 focus:outline-none focus:border-[#8A6F4A] focus:ring-1 focus:ring-[#7A6038] transition-colors leading-relaxed"
                />
              </div>
            </div>

            {/* Host Perks Callout */}
            <div className="bg-[#FAF9F6] border border-[#8A6F4A]/25 rounded-sm p-4 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-[#7A6038] shrink-0 mt-0.5" />
              <p className="text-sm text-[#2C3531]/90 leading-relaxed font-sans">
                <strong className="text-[#0E2C21] font-semibold">Host Perks Privilege:</strong> Direct inquiries receive priority bridal villa allocation and a complimentary on-site menu tasting session.
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-[#0E2C21] hover:bg-[#193F30] text-[#FAF9F6] text-xs sm:text-sm font-sans uppercase tracking-[0.1em] font-semibold transition-all duration-300 shadow-md focus-ring cursor-pointer"
              >
                <span>Request Wedding Proposal</span>
                <Send className="w-4 h-4 text-[#B0966D]" />
              </button>
            </div>

            {/* Under-CTA Trust Reassurance */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-[11px] text-[#2C3531]/65 font-sans">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0E2C21]" />
                100% Private Estate Buyout
              </span>
              <span>•</span>
              <span>Zero Booking Intermediary Fees</span>
              <span>•</span>
              <span>Fast Response in &lt; 2 Hours</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
