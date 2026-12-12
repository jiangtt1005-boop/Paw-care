import React, { useState, useEffect } from 'react';
import { ServiceType, BookingFormData, EnquiryPetOption } from '../types';
import { Send, CheckCircle2, AlertCircle, Info, RefreshCw } from 'lucide-react';

interface EnquiryFormProps {
  presetService?: ServiceType;
  presetSuburb?: string;
  presetPetNote?: string;
  presetPetType?: EnquiryPetOption;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  presetService = 'dog-walking',
  presetSuburb = '',
  presetPetNote = '',
  presetPetType = 'not-sure',
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    suburbOrPostcode: presetSuburb || '',
    petType: presetPetType,
    petCount: '1',
    service: presetService || 'dog-walking',
    preferredDate: '',
    preferredTime: 'Morning (7am – 11am)',
    additionalRequirements: presetPetNote || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: presetService || prev.service,
      suburbOrPostcode: presetSuburb || prev.suburbOrPostcode,
      petType: presetPetType || prev.petType,
      additionalRequirements: presetPetNote || prev.additionalRequirements,
    }));
  }, [presetService, presetSuburb, presetPetNote, presetPetType]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter a sample full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter a sample email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format (e.g., sample@example.com).';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a sample phone number.';
    } else if (formData.phone.trim().length < 8) {
      newErrors.phone = 'Please provide a valid sample phone number.';
    }

    if (!formData.suburbOrPostcode.trim()) {
      newErrors.suburbOrPostcode = 'Please enter a sample Adelaide suburb or postcode.';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred service date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDemoSubmit = () => {
    if (!validate()) {
      setDemoSubmitted(false);
      return;
    }
    setDemoSubmitted(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleDemoSubmit();
  };

  const handleReset = () => {
    setDemoSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      suburbOrPostcode: '',
      petType: 'not-sure',
      petCount: '1',
      service: 'dog-walking',
      preferredDate: '',
      preferredTime: 'Morning (7am – 11am)',
      additionalRequirements: '',
    });
    setErrors({});
  };

  return (
    <div className="space-y-4">
      <p className="text-sm sm:text-base font-medium text-[#4A423B] leading-relaxed">
        Choose a pet profile or service, then try the demonstration enquiry form using fictional details.
      </p>

      <form
        onSubmit={handleFormSubmit}
        autoComplete="off"
        className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EAE3D9] shadow-xs space-y-6"
        noValidate
      >
        <div>
          <h2 className="text-2xl font-bold text-[#2A241F]">
            Pet Care &amp; Profile Enquiry Form
          </h2>
          <p className="text-xs sm:text-sm text-[#665D54] mt-1">
            Fields marked with an asterisk (<span className="text-[#D96B27] font-bold">*</span>) are required.
          </p>
        </div>

        {/* Demo Notice above input fields */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD2] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#476F53] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-medium text-[#3B342E] leading-relaxed">
            This is a demonstration form. Please use fictional details only. The information you enter will not be sent or stored.
          </p>
        </div>

        {/* Grid for Name, Email, Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="sm:col-span-2 space-y-1.5">
            <label htmlFor="enquiry-fullname" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
              Full Name <span className="text-[#D96B27]">*</span>
            </label>
            <input
              id="enquiry-fullname"
              type="text"
              autoComplete="off"
              required
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                if (demoSubmitted) setDemoSubmitted(false);
              }}
              placeholder="e.g. Alex Sample"
              className={`w-full px-4 py-3 bg-[#FAF7F2] border rounded-xl text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 ${
                errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-[#DDD3C7] focus:border-[#D96B27]'
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="enquiry-email" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
              Email Address <span className="text-[#D96B27]">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              autoComplete="off"
              required
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
                if (demoSubmitted) setDemoSubmitted(false);
              }}
              placeholder="e.g. sample@example.com"
              className={`w-full px-4 py-3 bg-[#FAF7F2] border rounded-xl text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 ${
                errors.email ? 'border-red-400 bg-red-50/20' : 'border-[#DDD3C7] focus:border-[#D96B27]'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label htmlFor="enquiry-phone" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
              Phone Number <span className="text-[#D96B27]">*</span>
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              autoComplete="off"
              required
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
                if (demoSubmitted) setDemoSubmitted(false);
              }}
              placeholder="e.g. 0400 000 000"
              className={`w-full px-4 py-3 bg-[#FAF7F2] border rounded-xl text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 ${
                errors.phone ? 'border-red-400 bg-red-50/20' : 'border-[#DDD3C7] focus:border-[#D96B27]'
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          {/* Suburb or Postcode */}
          <div className="sm:col-span-2 space-y-1.5">
            <label htmlFor="enquiry-suburb" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
              Adelaide Suburb or Postcode <span className="text-[#D96B27]">*</span>
            </label>
            <input
              id="enquiry-suburb"
              type="text"
              autoComplete="off"
              required
              value={formData.suburbOrPostcode}
              onChange={(e) => {
                setFormData({ ...formData, suburbOrPostcode: e.target.value });
                if (errors.suburbOrPostcode) setErrors({ ...errors, suburbOrPostcode: undefined });
                if (demoSubmitted) setDemoSubmitted(false);
              }}
              placeholder="e.g. Norwood (5067) or Adelaide CBD (5000)"
              className={`w-full px-4 py-3 bg-[#FAF7F2] border rounded-xl text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 ${
                errors.suburbOrPostcode ? 'border-red-400 bg-red-50/20' : 'border-[#DDD3C7] focus:border-[#D96B27]'
              }`}
            />
            {errors.suburbOrPostcode && (
              <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.suburbOrPostcode}</span>
              </p>
            )}
          </div>
        </div>

        {/* Pet Information */}
        <div className="pt-4 border-t border-[#F2ECE4] space-y-5">
          <h3 className="font-bold text-[#2A241F] text-base">
            Pet Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Pet Category / Type Selector */}
            <div className="space-y-1.5">
              <label htmlFor="enquiry-pettype" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Pet Category <span className="text-[#D96B27]">*</span>
              </label>
              <select
                id="enquiry-pettype"
                value={formData.petType}
                onChange={(e) =>
                  setFormData({ ...formData, petType: e.target.value as EnquiryPetOption })
                }
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD3C7] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 focus:border-[#D96B27]"
              >
                <option value="kitten">Kitten</option>
                <option value="adult-cat">Adult Cat</option>
                <option value="puppy">Puppy</option>
                <option value="adult-dog">Adult Dog</option>
                <option value="not-sure">Not Sure Yet</option>
              </select>
            </div>

            {/* Number of Pets */}
            <div className="space-y-1.5">
              <label htmlFor="enquiry-petcount" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Number of Pets <span className="text-[#D96B27]">*</span>
              </label>
              <select
                id="enquiry-petcount"
                value={formData.petCount}
                onChange={(e) => setFormData({ ...formData, petCount: e.target.value })}
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD3C7] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 focus:border-[#D96B27]"
              >
                <option value="1">1 Pet</option>
                <option value="2">2 Pets</option>
                <option value="3">3 Pets</option>
                <option value="4+">4 or More Pets</option>
              </select>
            </div>

            {/* Required Service Dropdown */}
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="enquiry-service" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Required Service or Enquiry Topic <span className="text-[#D96B27]">*</span>
              </label>
              <select
                id="enquiry-service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value as ServiceType })}
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD3C7] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 focus:border-[#D96B27]"
              >
                <option value="dog-walking">Dog Walking (Active outdoor exercise)</option>
                <option value="in-home-feeding">In-Home Pet Feeding (Fresh food &amp; water visits)</option>
                <option value="basic-pet-care">Basic Pet Care (General daily support &amp; routine)</option>
                <option value="short-term-sitting">Short-Term Pet Sitting (Temporary in-home care)</option>
                <option value="combination-other">Pet Profile / Combination Enquiry</option>
              </select>
            </div>

            {/* Preferred Service Date */}
            <div className="space-y-1.5">
              <label htmlFor="enquiry-date" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Preferred Date <span className="text-[#D96B27]">*</span>
              </label>
              <input
                id="enquiry-date"
                type="date"
                required
                value={formData.preferredDate}
                onChange={(e) => {
                  setFormData({ ...formData, preferredDate: e.target.value });
                  if (demoSubmitted) setDemoSubmitted(false);
                }}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 bg-[#FAF7F2] border rounded-xl text-sm transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 ${
                  errors.preferredDate ? 'border-red-400 bg-red-50/20' : 'border-[#DDD3C7] focus:border-[#D96B27]'
                }`}
              />
              {errors.preferredDate && (
                <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.preferredDate}</span>
                </p>
              )}
            </div>

            {/* Preferred Time Window */}
            <div className="space-y-1.5">
              <label htmlFor="enquiry-time" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Preferred Time of Day
              </label>
              <select
                id="enquiry-time"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD3C7] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 focus:border-[#D96B27]"
              >
                <option value="Morning (7am – 11am)">Morning (7:00 am – 11:00 am)</option>
                <option value="Midday (11am – 2pm)">Midday (11:00 am – 2:00 pm)</option>
                <option value="Afternoon (2pm – 6pm)">Afternoon (2:00 pm – 6:00 pm)</option>
                <option value="Flexible / Multiple Visits">Flexible / Multiple Visits</option>
              </select>
            </div>

            {/* Additional Pet Care Requirements */}
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="enquiry-notes" className="block text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                Additional Pet Care Requirements &amp; Questions
              </label>
              <textarea
                id="enquiry-notes"
                rows={4}
                autoComplete="off"
                value={formData.additionalRequirements}
                onChange={(e) => {
                  setFormData({ ...formData, additionalRequirements: e.target.value });
                  if (demoSubmitted) setDemoSubmitted(false);
                }}
                placeholder="Share sample questions about a cat or dog profile, daily routines, feeding instructions, or care preferences..."
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD3C7] rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-[#D96B27]/30 focus:border-[#D96B27]"
              />
            </div>
          </div>
        </div>

        {/* Demonstration Disclaimer Notice below inputs */}
        <div className="p-4 rounded-xl bg-[#FFF9F4] border border-[#F6E1D3] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-medium text-[#7B4620] leading-relaxed">
            This demonstration does not create a booking, send an email or save your information.
          </p>
        </div>

        {/* Submit Demo & Reset Buttons (e.preventDefault() prevents any network submission) */}
        <div className="pt-2 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 py-4 px-6 text-base font-semibold text-white bg-[#D96B27] hover:bg-[#C25C1C] rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Demo Enquiry</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="py-4 px-5 text-sm font-semibold text-[#3D352E] bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#DDD3C7] rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-[#D96B27]" />
              <span>Reset Form</span>
            </button>
          </div>

          {/* Accessible status message immediately below button */}
          <div role="status" aria-live="polite">
            {demoSubmitted && (
              <div className="p-4 rounded-2xl bg-[#EBF1EC] border border-[#C6D9CB] text-[#2F4E37] flex items-center gap-3 text-sm font-semibold">
                <CheckCircle2 className="w-5 h-5 text-[#476F53] shrink-0" />
                <span>Demo complete! No information was sent or stored. No booking has been created.</span>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};
