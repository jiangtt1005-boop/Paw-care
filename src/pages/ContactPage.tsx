import React from 'react';
import { Page, ServiceType } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { Clock, MapPin, Calendar, ShieldCheck } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: Page, sectionId?: string) => void;
  presetService?: ServiceType;
  presetSuburb?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  presetService = 'dog-walking',
  presetSuburb = '',
}) => {
  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Header */}
      <section className="pt-6 sm:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#A64B17] uppercase">
              <Calendar className="w-4 h-4 text-[#D96B27]" />
              <span>Demonstration Enquiries</span>
              <span aria-hidden="true" className="text-[#C4B7A6]">·</span>
              <span>Adelaide, South Australia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#28231E] tracking-tight">
              Try a Pet Care Enquiry
            </h1>
            <p className="text-base sm:text-lg text-[#61574E] leading-relaxed">
              Try the demonstration enquiry form below using fictional details to explore how enquiries work for cat and dog profiles and local pet care services across Adelaide.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-8">
            <EnquiryForm
              presetService={presetService}
              presetSuburb={presetSuburb}
              onNavigate={onNavigate}
            />
          </div>

          {/* Right Column: Demonstration & Process Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-7 border border-[#E5DDD2] space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#476F53]">
                <ShieldCheck className="w-4 h-4" />
                <span>Demonstration Mode</span>
              </div>
              <h3 className="font-bold text-[#2A241F] text-base">
                Local Portfolio Demo Form
              </h3>
              <p className="text-xs sm:text-sm text-[#61574E] leading-relaxed">
                This enquiry form operates locally in your browser so visitors can test validation and preview the enquiry workflow safely. No personal details are transmitted, saved, or stored.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('home', 'pet-profiles')}
                className="text-xs font-semibold text-[#D96B27] hover:text-[#B85419] transition-colors cursor-pointer"
              >
                View Pet Profiles →
              </button>
            </div>

            {/* What Happens Next Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE3D9] shadow-xs space-y-4">
              <h3 className="font-bold text-[#2A241F] text-base">
                How Enquiries Work (Example)
              </h3>
              <div className="space-y-3.5 text-xs sm:text-sm text-[#61574E]">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#EBF1EC] text-[#476F53] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>Choose a pet profile or service and note any questions about routine.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#EBF1EC] text-[#476F53] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Enter sample details into the demo enquiry form and run validation.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#EBF1EC] text-[#476F53] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>Review the on-page status confirmation showing no data was sent.</span>
                </div>
              </div>
            </div>

            {/* Response Hours */}
            <div className="bg-[#FAF7F2] rounded-3xl p-6 border border-[#E5DDD2] space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A64B17]">
                <Clock className="w-4 h-4 text-[#D96B27]" />
                <span>Adelaide Service Hours (Example)</span>
              </div>
              <p className="text-xs text-[#665D54] leading-relaxed">
                Paw Care Adelaide is a fictional demonstration site illustrating local Adelaide pet care support (ACST).
              </p>
              <div className="pt-2 text-xs font-medium text-[#2C2621] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D96B27]" />
                <span>Servicing Metropolitan Adelaide, SA</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
