import React, { useState } from 'react';
import { Page, ServiceType, PetProfile, PetCategory, EnquiryPetOption } from '../types';
import { siteImages } from '../assets';
import { servicesData, petProfiles, faqsData } from '../data/mockData';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  ArrowRight,
  MapPin,
  Compass,
  FileText,
  MessagesSquare,
  PawPrint,
  ChevronDown,
  ChevronUp,
  BookOpen,
  X,
  UserCheck,
  Cat,
  Dog,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: Page, sectionId?: string, articleSlug?: string) => void;
  onSelectServiceForBooking: (serviceId: ServiceType) => void;
}

const CATEGORIES: PetCategory[] = ['Kittens', 'Adult Cats', 'Puppies', 'Adult Dogs'];

const categoryToEnquiryOption: Record<PetCategory, EnquiryPetOption> = {
  Kittens: 'kitten',
  'Adult Cats': 'adult-cat',
  Puppies: 'puppy',
  'Adult Dogs': 'adult-dog',
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectServiceForBooking }) => {
  const [activeCategory, setActiveCategory] = useState<PetCategory | 'All'>('All');
  const [selectedPetModal, setSelectedPetModal] = useState<PetProfile | null>(null);
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-pet-1', 'faq-pet-2']);
  const [enquiryPresetNote, setEnquiryPresetNote] = useState<string>('');
  const [enquiryPresetOption, setEnquiryPresetOption] = useState<EnquiryPetOption>('not-sure');

  const petFaqs = faqsData.filter((f) => f.category === 'Pet Profiles & Care');

  const visibleProfiles =
    activeCategory === 'All'
      ? petProfiles
      : petProfiles.filter((profile) => profile.category === activeCategory);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryClick = (category: PetCategory) => {
    setActiveCategory((prev) => (prev === category ? 'All' : category));
  };

  const handleProfileDestinationLink = (
    e: React.MouseEvent,
    destinationId: string,
    profile?: PetProfile
  ) => {
    e.preventDefault();
    if (selectedPetModal) {
      setSelectedPetModal(null);
    }
    if (destinationId === 'enquiry-area' && profile) {
      setEnquiryPresetOption(categoryToEnquiryOption[profile.category]);
      setEnquiryPresetNote(
        `Sample question about fictional example profile: ${profile.name} (${profile.category}, ${profile.age})`
      );
    }
    setTimeout(() => {
      scrollToSection(destinationId);
    }, 50);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      {/* 1. Hero Section */}
      <section className="relative pt-6 sm:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#A64B17] uppercase">
                <MapPin className="w-4 h-4 text-[#D96B27]" />
                <span>Adelaide, South Australia</span>
                <span aria-hidden="true" className="text-[#C4B7A6]">·</span>
                <span>Pet Information &amp; Care Demo</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#28231E] leading-[1.12] tracking-tight">
                Find a Pet That Fits Your Home
              </h1>

              <p className="text-base sm:text-lg text-[#5E554D] leading-relaxed max-w-xl">
                Explore kitten, adult cat, puppy and adult dog profiles. Compare their personalities, daily routines and care needs to get a sense of which pet might fit your household.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('pet-profiles')}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-white bg-[#D96B27] hover:bg-[#C25C1C] rounded-xl shadow-sm transition-all hover:translate-y-[-1px] cursor-pointer"
                >
                  <span>View Pet Profiles</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[#38312B] bg-white hover:bg-[#F5EFE8] border border-[#DDD3C7] rounded-xl transition-colors cursor-pointer"
                >
                  Explore Our Services
                </button>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-3 text-xs sm:text-sm text-[#73685E]">
                <span>Kittens &amp; Adult Cats</span>
                <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                <span>Puppies &amp; Adult Dogs</span>
                <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                <span>Portfolio Demonstration</span>
              </div>
            </div>

            {/* Right Hero Visual Asset */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E8DEC0]/60 bg-[#EFE9DF]">
                <img
                  src={siteImages.hero}
                  alt="Illustrative photo of a friendly dog and cat resting together in a sunlit home"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[16/10] sm:aspect-[16/10] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#26211C]/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white text-xs sm:text-sm flex items-center justify-between">
                  <span className="font-medium drop-shadow-sm">Illustrative photo · Cats and dogs in home care</span>
                  <span className="bg-[#FAF7F2]/90 text-[#2B2520] px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
                    Adelaide Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pet Profiles Section (id="pet-profiles") */}
      <section id="pet-profiles" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#476F53]">
              Fictional Example Profiles
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
              Pet Profiles
            </h2>
            <p className="text-sm sm:text-base text-[#61574E] leading-relaxed">
              Browse example profiles across four categories. All names, ages and behaviours are fictional examples created for demonstration purposes.
            </p>
          </div>
          <a
            href="#care-environment"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('care-environment');
            }}
            className="inline-flex items-center text-sm font-semibold text-[#D96B27] hover:text-[#B85419] transition-colors shrink-0"
          >
            <span>Explore Care and Living Environment</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

        {/* Four Category Controls */}
        <div className="mb-8 space-y-3">
          <div
            role="group"
            aria-label="Filter pet profiles by category"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EFE9DF] rounded-2xl w-fit border border-[#E2D8CB]"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D96B27] ${
                    isSelected
                      ? 'bg-white text-[#D96B27] shadow-xs font-semibold'
                      : 'text-[#5C534B] hover:text-[#29231E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {activeCategory !== 'All' && (
            <div className="flex items-center gap-3 text-xs text-[#61574E]">
              <span>
                Showing <strong>{activeCategory}</strong> ({visibleProfiles.length} example profiles)
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="font-semibold text-[#D96B27] hover:underline cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D96B27] rounded"
              >
                Show all 4 categories
              </button>
            </div>
          )}
        </div>

        {/* Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProfiles.map((profile) => (
            <article
              key={profile.id}
              className="bg-white rounded-3xl border border-[#EAE3D9] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div>
                {profile.image ? (
                  <figure className="relative bg-[#EFE9DF]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={profile.image}
                        alt={profile.alt || `Illustrative photo for ${profile.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-5 py-1.5 bg-[#FAF7F2] border-b border-[#EAE3D9] text-[11px] font-medium text-[#73685E]">
                      Illustrative photo · Fictional example
                    </figcaption>
                  </figure>
                ) : (
                  <div className="px-5 py-2.5 bg-[#FAF7F2] border-b border-[#EAE3D9] text-[11px] font-medium text-[#73685E]">
                    Text-only profile · Fictional example
                  </div>
                )}

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#476F53]">
                      <span>{profile.category}</span>
                      <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                      <span>{profile.age}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#2A241F]">
                      {profile.name}
                    </h3>
                  </div>

                  <dl className="space-y-2.5 text-xs sm:text-sm text-[#554C44]">
                    <div>
                      <dt className="font-bold text-[#2A241F]">Age</dt>
                      <dd className="mt-0.5 leading-relaxed">{profile.age}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#2A241F]">Personality</dt>
                      <dd className="mt-0.5 leading-relaxed">{profile.personality}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#2A241F]">Daily Routine</dt>
                      <dd className="mt-0.5 leading-relaxed">{profile.dailyRoutine}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#2A241F]">Suitable Household</dt>
                      <dd className="mt-0.5 leading-relaxed">{profile.suitableHousehold}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#F3ECE4] space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedPetModal(profile)}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-[#38312B] bg-[#FAF7F2] hover:bg-[#F2EAE0] border border-[#DDD3C7] rounded-xl transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D96B27]"
                >
                  Open {profile.name}’s Profile
                </button>

                <div className="flex flex-col gap-1.5 pt-1">
                  <a
                    href="#care-environment"
                    onClick={(e) => handleProfileDestinationLink(e, 'care-environment', profile)}
                    className="inline-flex items-center text-xs font-semibold text-[#476F53] hover:text-[#2F4E37] underline underline-offset-2"
                  >
                    <span>Explore Care and Living Environment</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 shrink-0" />
                  </a>
                  <a
                    href="#enquiry-area"
                    onClick={(e) => handleProfileDestinationLink(e, 'enquiry-area', profile)}
                    className="inline-flex items-center text-xs font-semibold text-[#D96B27] hover:text-[#B85419] underline underline-offset-2"
                  >
                    <span>See How Enquiries Work</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 shrink-0" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Care and Living Environment Section (id="care-environment") */}
      <section id="care-environment" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3ECE3] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E5DDD2] space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A64B17]">
                Example Care Overview
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
                Care and Living Environment
              </h2>
              <p className="text-sm sm:text-base text-[#5C534B] leading-relaxed">
                Knowing who looks after a pet, where it spends its day and what its routine looks like can help you decide whether it might suit your home.
              </p>

              <div className="bg-[#FAF7F2] rounded-2xl p-5 sm:p-6 border border-[#E5DCD0] space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF1EC] text-[#476F53] flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#2A241F]">
                    Who looks after the pets?
                  </h3>
                </div>
                <p className="text-sm text-[#5C534B] leading-relaxed">
                  In this portfolio example, the designated carer manages daily feeding, cleaning, activity and observation. Profiles show the routines and behaviours a prospective owner might ask about before making a decision.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href="#pet-faqs"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('pet-faqs');
                  }}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D96B27] hover:bg-[#C25C1C] rounded-xl transition-colors"
                >
                  <span>Read the Pet FAQs</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="bg-white rounded-2xl overflow-hidden border border-[#E5DCD0] shadow-xs">
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE9DF]">
                  <img
                    src={siteImages.homeFeeding}
                    alt="Illustrative photo of a cat eating from a clean ceramic bowl next to fresh water in a bright home kitchen"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2 text-xs font-medium text-[#6B6157] bg-[#FAF7F2] border-t border-[#EAE2D7]">
                  Illustrative photo
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Four Care Cards: Kittens, Adult Cats, Puppies, Adult Dogs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E5DCD0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#EBF1EC] text-[#476F53] flex items-center justify-center">
                <Cat className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#2A241F]">
                Kittens
              </h3>
              <p className="text-sm text-[#5C534B] leading-relaxed">
                The example setup includes a quiet sleeping area, supervised play and gradual introductions to new people. The profile explains how each kitten responds to activity and unfamiliar surroundings.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E5DCD0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FBEFE7] text-[#D96B27] flex items-center justify-center">
                <Cat className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#2A241F]">
                Adult Cats
              </h3>
              <p className="text-sm text-[#5C534B] leading-relaxed">
                The example setup includes a resting area, a scratching surface and places to retreat or perch. Profiles describe familiar routines and preferred levels of interaction.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E5DCD0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#EFE9DF] text-[#7A6451] flex items-center justify-center">
                <Dog className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#2A241F]">
                Puppies
              </h3>
              <p className="text-sm text-[#5C534B] leading-relaxed">
                The example routine includes supervised play, regular toilet breaks, short training sessions and a quiet place to rest. Profiles describe how each puppy responds to new people and environments.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E5DCD0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#EBF1EC] text-[#476F53] flex items-center justify-center">
                <Dog className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#2A241F]">
                Adult Dogs
              </h3>
              <p className="text-sm text-[#5C534B] leading-relaxed">
                The example routine includes walks, enrichment and time to settle indoors. Profiles describe each dog's activity level and the type of routine that may suit it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pet FAQs Section (id="pet-faqs") */}
      <section id="pet-faqs" className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#A64B17]">
              Common Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
              Pet FAQs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('faqs')}
            className="inline-flex items-center text-sm font-semibold text-[#D96B27] hover:text-[#B85419] transition-colors cursor-pointer"
          >
            <span>View All Pet FAQs</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </button>
        </div>

        <div className="space-y-3.5">
          {petFaqs.map((faq) => {
            const isOpen = openFaqIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#EAE3D9] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF7F2]/60 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#2A241F]">
                    {faq.question}
                  </h3>
                  <span className="w-8 h-8 rounded-full bg-[#F5EFE7] text-[#695E54] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#D96B27]" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#5C534A] leading-relaxed border-t border-[#F2ECE3]">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Care Guides Section (links to Blog & Care Guides page) */}
      <section id="care-guides" className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#EAE3D9] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#476F53]">
              <BookOpen className="w-4 h-4 text-[#476F53]" />
              <span>Care Guides</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
              Bringing a Cat or Dog Home: A First-Week Checklist
            </h2>
            <p className="text-sm sm:text-base text-[#61574E] leading-relaxed">
              Prepare a quiet resting area, keep first-day introductions calm, and plan a consistent first-week routine tailored for kittens, adult cats, puppies, or adult dogs.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto">
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog', undefined, 'bringing-a-cat-or-dog-home-first-week-checklist');
              }}
              className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#476F53] hover:bg-[#385942] rounded-xl transition-colors whitespace-nowrap"
            >
              <span>Read the Care Guide</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. Enquiry Area (id="enquiry-area") */}
      <section id="enquiry-area" className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A64B17]">
            Try the Demonstration Form
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
            Booking &amp; Pet Enquiries
          </h2>
        </div>

        <EnquiryForm
          presetService="combination-other"
          presetPetType={enquiryPresetOption}
          presetPetNote={enquiryPresetNote}
        />
      </section>

      {/* 7. Local Pet Care Services Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#A64B17] mb-2">
              Local Pet Care Services
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
              Our Pet Care Services in Adelaide
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center text-sm font-semibold text-[#D96B27] hover:text-[#B85419] transition-colors cursor-pointer group"
          >
            <span>View All Service Details</span>
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE3D9] overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE9DF]">
                <img
                  src={service.image}
                  alt={service.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-semibold text-[#2C2621]">
                  Service 0{index + 1}
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#2A241F] mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-[#476F53] mb-2.5">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-[#665D54] leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F3ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-xs font-semibold text-[#665D54] hover:text-[#2A241F] transition-colors cursor-pointer"
                  >
                    Learn More
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectServiceForBooking(service.id);
                      onNavigate('contact');
                    }}
                    className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#D96B27] hover:bg-[#C25C1C] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Three-Step Booking Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3ECE3] rounded-3xl p-8 sm:p-12 border border-[#E5DDD2]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A64B17] block mb-2">
              Simple &amp; Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2A241F]">
              How Paw Care Adelaide Works
            </h2>
            <p className="text-sm sm:text-base text-[#685E55] mt-2">
              Getting started is straightforward. Compare example profiles, check care routines, or test the demo enquiry form.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-[#E5DCD0] space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#E8DDD0] text-[#D96B27] font-bold flex items-center justify-center text-sm">
                01
              </div>
              <h3 className="text-lg font-bold text-[#2A241F] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D96B27]" />
                <span>Explore Profiles &amp; Services</span>
              </h3>
              <p className="text-sm text-[#665D54] leading-relaxed">
                Compare kitten, adult cat, puppy and adult dog profiles alongside our dog walking, feeding, basic care and short-term sitting options.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-[#E5DCD0] space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#E8DDD0] text-[#D96B27] font-bold flex items-center justify-center text-sm">
                02
              </div>
              <h3 className="text-lg font-bold text-[#2A241F] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#D96B27]" />
                <span>Try a Demo Enquiry</span>
              </h3>
              <p className="text-sm text-[#665D54] leading-relaxed">
                Fill in the demo enquiry form with sample details, preferred dates, and any questions you would ask a carer.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-[#E5DCD0] space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-[#E8DDD0] text-[#D96B27] font-bold flex items-center justify-center text-sm">
                03
              </div>
              <h3 className="text-lg font-bold text-[#2A241F] flex items-center gap-2">
                <MessagesSquare className="w-4 h-4 text-[#D96B27]" />
                <span>Plan Daily Routines</span>
              </h3>
              <p className="text-sm text-[#665D54] leading-relaxed">
                Use the Care and Living Environment overview and First-Week Checklist to reflect on household schedules and care needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#2E2822] text-[#F3EFE9] overflow-hidden p-8 sm:p-14 shadow-lg border border-[#443B33]">
          <div className="max-w-3xl space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E8A57A] block">
              Paw Care Adelaide
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Explore Pet Profiles or Try the Demo Enquiry Form
            </h2>
            <p className="text-base text-[#C7BCB0] leading-relaxed">
              Browse our four pet categories, review the care environment examples, or test the enquiry form using sample details.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('pet-profiles')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-[#D96B27] hover:bg-[#C25C1C] rounded-xl transition-colors cursor-pointer"
              >
                <span>View Pet Profiles</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[#E5DED5] bg-[#3E362F] hover:bg-[#4E443B] rounded-xl transition-colors cursor-pointer"
              >
                Open Demo Enquiry Page
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pet Profile Modal */}
      {selectedPetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26211C]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pet-modal-title"
          onClick={() => setSelectedPetModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-[#EAE3D9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedPetModal.image ? (
              <figure className="relative bg-[#EFE9DF]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={selectedPetModal.image}
                    alt={selectedPetModal.alt || `Illustrative photo for ${selectedPetModal.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPetModal(null)}
                  aria-label="Close pet profile modal"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#2C2621] hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <figcaption className="px-6 py-1.5 bg-[#FAF7F2] border-b border-[#EAE3D9] text-xs font-medium text-[#6B6157]">
                  Illustrative photo · Fictional example profile
                </figcaption>
              </figure>
            ) : (
              <div className="px-6 py-3.5 bg-[#FAF7F2] border-b border-[#EAE3D9] flex items-center justify-between">
                <span className="text-xs font-medium text-[#6B6157]">
                  Text-only profile · Fictional example
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPetModal(null)}
                  aria-label="Close pet profile modal"
                  className="w-8 h-8 rounded-full bg-white text-[#2C2621] hover:bg-[#EFE8DD] flex items-center justify-center border border-[#DDD3C7] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#476F53]">
                  <span>{selectedPetModal.category}</span>
                  <span aria-hidden="true" className="text-[#C7BCB0]">·</span>
                  <span>{selectedPetModal.age}</span>
                </div>
                <h2 id="pet-modal-title" className="text-2xl font-bold text-[#2A241F] mt-0.5">
                  {selectedPetModal.name}
                </h2>
              </div>

              <dl className="space-y-3.5 text-sm text-[#554C44]">
                <div>
                  <dt className="font-bold text-[#2A241F]">Age</dt>
                  <dd className="mt-0.5 leading-relaxed">{selectedPetModal.age}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#2A241F]">Personality</dt>
                  <dd className="mt-0.5 leading-relaxed">{selectedPetModal.personality}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#2A241F]">Daily Routine</dt>
                  <dd className="mt-0.5 leading-relaxed">{selectedPetModal.dailyRoutine}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#2A241F]">Suitable Household</dt>
                  <dd className="mt-0.5 leading-relaxed">{selectedPetModal.suitableHousehold}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#F0E9DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href="#care-environment"
                  onClick={(e) =>
                    handleProfileDestinationLink(e, 'care-environment', selectedPetModal)
                  }
                  className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#476F53] hover:text-[#2F4E37] underline underline-offset-2"
                >
                  <span>Explore Care and Living Environment</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
                <a
                  href="#enquiry-area"
                  onClick={(e) => handleProfileDestinationLink(e, 'enquiry-area', selectedPetModal)}
                  className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#D96B27] hover:text-[#B85419] underline underline-offset-2"
                >
                  <span>See How Enquiries Work</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
