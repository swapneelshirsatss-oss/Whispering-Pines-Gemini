import React, { useState } from 'react';
import { 
  Car, 
  Plane, 
  Train, 
  Bus, 
  Navigation, 
  Clock, 
  MapPin, 
  Compass, 
  ArrowUpRight, 
  ExternalLink,
  MessageSquareQuote,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { TRANSIT_ROUTES, type TransitRoute } from '../data/transitMatrix';
import { RESORT_CONTACT, generateWhatsAppLink } from '../data';

interface DistanceTransitMatrixProps {
  initialCategory?: "all" | "transit_hubs" | "local_sights";
  title?: string;
  subtitle?: string;
  className?: string;
  hideHeader?: boolean;
}

export default function DistanceTransitMatrix({
  initialCategory = "all",
  title = "Distance & Transit Matrix: Connectivity & Travel Times",
  subtitle = "Accurate driving distances, estimated durations, and verified Google Maps turn-by-turn routes to Whispering Pines Resort in Malla Ramgarh.",
  className = "",
  hideHeader = false
}: DistanceTransitMatrixProps) {
  const [activeTab, setActiveTab] = useState<"all" | "transit_hubs" | "local_sights">(initialCategory);

  const filteredRoutes = activeTab === "all" 
    ? TRANSIT_ROUTES 
    : TRANSIT_ROUTES.filter(route => route.category === activeTab);

  const renderIcon = (iconType: TransitRoute['iconType']) => {
    switch (iconType) {
      case 'plane':
        return <Plane className="w-4 h-4 text-[#B0966D]" />;
      case 'train':
        return <Train className="w-4 h-4 text-[#B0966D]" />;
      case 'bus':
        return <Bus className="w-4 h-4 text-[#B0966D]" />;
      case 'temple':
        return <Sparkles className="w-4 h-4 text-[#B0966D]" />;
      case 'lake':
        return <Compass className="w-4 h-4 text-[#B0966D]" />;
      case 'mountain':
        return <MapPin className="w-4 h-4 text-[#B0966D]" />;
      case 'car':
      default:
        return <Car className="w-4 h-4 text-[#B0966D]" />;
    }
  };

  return (
    <section className={`w-full py-12 ${className}`} id="distance-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2C21]/5 border border-[#0E2C21]/15 text-[#0E2C21] font-sans text-xs uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5 text-[#B0966D]" />
              <span>Travel Time & Route Planner</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E2C21] tracking-tight">
              {title}
            </h2>
            <div className="w-16 rule-brass-left mx-auto my-3.5"></div>
            <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
              {subtitle}
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 shadow-sm ${
              activeTab === "all"
                ? "bg-[#0E2C21] text-[#FAF9F6] ring-2 ring-[#B0966D]"
                : "bg-white text-gray-700 hover:bg-[#FAF9F6] border border-[#EAE8E3]"
            }`}
          >
            <span>All 9 Routes</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              activeTab === "all" ? "bg-[#B0966D] text-[#0E2C21] font-bold" : "bg-gray-100 text-gray-600"
            }`}>
              9
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("transit_hubs")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 shadow-sm ${
              activeTab === "transit_hubs"
                ? "bg-[#0E2C21] text-[#FAF9F6] ring-2 ring-[#B0966D]"
                : "bg-white text-gray-700 hover:bg-[#FAF9F6] border border-[#EAE8E3]"
            }`}
          >
            <Plane className="w-3.5 h-3.5 text-[#7A6038]" />
            <span>Transit Hubs & Metros</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              activeTab === "transit_hubs" ? "bg-[#B0966D] text-[#0E2C21] font-bold" : "bg-gray-100 text-gray-600"
            }`}>
              5
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("local_sights")}
            className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all flex items-center gap-2 shadow-sm ${
              activeTab === "local_sights"
                ? "bg-[#0E2C21] text-[#FAF9F6] ring-2 ring-[#B0966D]"
                : "bg-white text-gray-700 hover:bg-[#FAF9F6] border border-[#EAE8E3]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7A6038]" />
            <span>Sightseeing & Temples</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              activeTab === "local_sights" ? "bg-[#B0966D] text-[#0E2C21] font-bold" : "bg-gray-100 text-gray-600"
            }`}>
              4
            </span>
          </button>
        </div>

        {/* Desktop Table View (Hidden on Mobile) */}
        <div className="hidden lg:block bg-white rounded-sm border border-[#EAE8E3] shadow-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0E2C21] text-[#FAF9F6] font-sans text-xs uppercase tracking-wider border-b border-[#B0966D]/30">
                <th className="py-4 px-5">Origin Point</th>
                <th className="py-4 px-4">Transport Mode</th>
                <th className="py-4 px-4 text-center">Distance</th>
                <th className="py-4 px-4 text-center">Duration</th>
                <th className="py-4 px-5">Recommended Highway Route</th>
                <th className="py-4 px-5 text-right">Google Maps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm font-sans">
              {filteredRoutes.map((route, idx) => (
                <tr 
                  key={route.id} 
                  className={`hover:bg-[#FAF9F6] transition-colors ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  {/* Origin */}
                  <td className="py-4 px-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-sm bg-[#0E2C21]/5 flex items-center justify-center shrink-0 mt-0.5 border border-[#0E2C21]/10">
                        {renderIcon(route.iconType)}
                      </div>
                      <div>
                        <div className="font-bold text-[#0E2C21] text-sm">
                          {route.origin}
                        </div>
                        {route.badge && (
                          <span className="inline-block mt-1 text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#B0966D]/15 text-[#0E2C21] font-semibold border border-[#8A6F4A]/30">
                            {route.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Mode */}
                  <td className="py-4 px-4 text-gray-600 font-medium">
                    {route.mode}
                  </td>

                  {/* Distance */}
                  <td className="py-4 px-4 text-center">
                    <span className="font-sans font-bold text-sm text-[#0E2C21] bg-[#FAF9F6] px-2.5 py-1 rounded-sm border border-[#EAE8E3]">
                      {route.distanceKm}
                    </span>
                  </td>

                  {/* Duration */}
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#0E2C21] bg-[#B0966D]/20 px-2.5 py-1 rounded-full border border-[#8A6F4A]/40 whitespace-nowrap">
                      <Clock className="w-3 h-3 text-[#0E2C21]" />
                      {route.duration}
                    </span>
                  </td>

                  {/* Route & Path */}
                  <td className="py-4 px-5 text-xs text-gray-600 max-w-xs">
                    <div className="font-semibold text-[#0E2C21] mb-0.5">
                      {route.recommendedRouteName}
                    </div>
                    <div className="text-[11px] text-gray-500 line-clamp-2">
                      {route.routeDescription}
                    </div>
                  </td>

                  {/* Navigation CTA */}
                  <td className="py-4 px-5 text-right">
                    <a
                      href={route.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#0E2C21] hover:bg-[#B0966D] text-[#FAF9F6] hover:text-[#0E2C21] px-3.5 py-2 rounded-sm font-sans text-xs font-semibold transition-all shadow-sm group whitespace-nowrap"
                      title={`Open driving directions from ${route.origin} on Google Maps`}
                    >
                      <Navigation className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
                      <span>Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Card View (Visible below lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
          {filteredRoutes.map((route) => (
            <div 
              key={route.id}
              className="bg-white p-5 rounded-sm border border-[#EAE8E3] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-sm bg-[#0E2C21]/5 flex items-center justify-center shrink-0 border border-[#0E2C21]/10">
                      {renderIcon(route.iconType)}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0E2C21] text-sm leading-snug">
                        {route.origin}
                      </h3>
                      <span className="text-xs text-gray-500 font-medium">
                        {route.mode}
                      </span>
                    </div>
                  </div>

                  {route.badge && (
                    <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#B0966D]/15 text-[#0E2C21] font-semibold border border-[#8A6F4A]/30 shrink-0">
                      {route.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 py-2 border-y border-gray-100 my-3">
                  <div className="flex-1 bg-[#FAF9F6] p-2 rounded-sm text-center border border-[#EAE8E3]">
                    <span className="text-[10px] font-sans text-gray-500 block uppercase">Distance</span>
                    <span className="font-sans font-bold text-sm text-[#0E2C21]">{route.distanceKm}</span>
                  </div>
                  <div className="flex-1 bg-[#B0966D]/15 p-2 rounded-sm text-center border border-[#8A6F4A]/30">
                    <span className="text-[10px] font-sans text-gray-600 block uppercase">Travel Time</span>
                    <span className="font-sans font-bold text-xs sm:text-sm text-[#0E2C21]">{route.duration}</span>
                  </div>
                </div>

                <div className="text-xs text-gray-600 space-y-1">
                  <p className="font-semibold text-[#0E2C21]">
                    {route.recommendedRouteName}
                  </p>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    {route.routeDescription}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={route.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0E2C21] hover:bg-[#B0966D] text-[#FAF9F6] hover:text-[#0E2C21] py-2.5 px-4 rounded-sm font-sans text-xs font-semibold transition-all shadow-sm group"
                >
                  <Navigation className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
                  <span>Open in Google Maps Navigation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Airport & Railway Station Cab Concierge Banner */}
        <div className="mt-8 bg-gradient-to-r from-[#0E2C21] to-[#113B2B] text-[#FAF9F6] p-6 sm:p-8 rounded-sm shadow-md border border-[#8A6F4A]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-sans text-[#7A6038] uppercase tracking-wider font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#7A6038]" />
              <span>Resort Transfer & Taxi Service</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAF9F6]">
              Need a Pick-Up from Kathgodam, Pantnagar or Delhi?
            </h3>
            <p className="text-sm sm:text-sm text-[#FAF9F6]/80 max-w-2xl">
              Whispering Pines Resort arranges trusted mountain drivers with clean commercial vehicles (Innova Crysta, Ertiga, Swift Dzire) directly to our gates in Malla Ramgarh.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3">
            <a
              href="https://wa.me/917505029696?text=Hi!%20I'm%20planning%20my%20trip%20to%20Whispering%20Pines%20Resort%20and%20would%20like%20to%20arrange%20a%20cab%20pick-up."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0E2C21] hover:bg-[#193F30] text-white border border-[#FAF9F6]/30 font-sans text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-sm shadow-sm transition-colors"
            >
              <svg className="w-4 h-4 shrink-0 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.554 4.1 1.523 5.823L0 24l6.344-1.498A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.792 9.792 0 01-5.002-1.374l-.359-.213-3.765.889.953-3.676-.234-.376A9.794 9.794 0 012.182 12C2.182 6.574 6.574 2.182 12 2.182S21.818 6.574 21.818 12 17.426 21.818 12 21.818z"/></svg>
              <span>Arrange Cab on WhatsApp</span>
            </a>
            <a
              href={`tel:${RESORT_CONTACT.phoneTel || '+917505029696'}`}
              className="inline-flex items-center gap-2 bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 text-[#FAF9F6] border border-[#FAF9F6]/20 font-mono text-xs font-semibold uppercase tracking-wider px-5 py-3.5 rounded-sm transition-all"
            >
              <span>Call 075050 29696</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
