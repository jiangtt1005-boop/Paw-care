import { siteImages } from '../assets';
import { ServiceItem, PetProfile, FaqItem, AdelaideArea } from '../types';

export const petProfiles: PetProfile[] = [
  // KITTENS
  {
    id: 'pet-luna',
    name: 'Luna',
    category: 'Kittens',
    age: '4 months',
    personality: 'Curious and playful.',
    dailyRoutine: 'Enjoys short play sessions and naps in a quiet spot.',
    suitableHousehold: 'May suit a household with time for supervised play.',
    image: siteImages.kittenPippa,
    alt: 'Illustrative photo of a young playful kitten beside a toy basket',
  },
  {
    id: 'pet-milo',
    name: 'Milo',
    category: 'Kittens',
    age: '5 months',
    personality: 'Gentle and initially shy.',
    dailyRoutine: 'Usually explores once the room is quiet.',
    suitableHousehold: 'May suit a household that can introduce people gradually.',
    image: siteImages.kittenMilo,
    alt: 'Illustrative photo of a gentle ginger tabby kitten sitting on a woven rug',
  },

  // ADULT CATS
  {
    id: 'pet-olive',
    name: 'Olive',
    category: 'Adult Cats',
    age: '3 years',
    personality: 'Calm and independent.',
    dailyRoutine: 'Enjoys a window perch and short evening play sessions.',
    suitableHousehold: 'May suit a household that can offer a predictable routine and space to retreat.',
    image: siteImages.homeFeeding,
    alt: 'Illustrative photo of an adult tabby cat in a sunlit home kitchen',
  },
  {
    id: 'pet-jasper',
    name: 'Jasper',
    category: 'Adult Cats',
    age: '6 years',
    personality: 'Sociable and relaxed.',
    dailyRoutine: 'Often settles nearby while people are home.',
    suitableHousehold: 'May suit someone looking for a cat that enjoys quiet company.',
    image: siteImages.petJasper,
    alt: 'Illustrative photo of a calm six-year-old adult grey tabby domestic shorthair cat with a white chest and white front paws resting on an oatmeal-coloured sofa',
  },

  // PUPPIES
  {
    id: 'pet-archie',
    name: 'Archie',
    category: 'Puppies',
    age: '4 months',
    personality: 'Enthusiastic and easily distracted.',
    dailyRoutine:
      'His example routine includes short training sessions, toilet breaks and plenty of rest.',
    suitableHousehold: 'May suit a household with time for consistent daily training.',
    image: siteImages.petArchie,
    alt: 'Illustrative photo of a curious four-month-old golden-tan mixed-breed puppy sitting on a light beige rug beside a small soft toy',
  },
  {
    id: 'pet-ruby',
    name: 'Ruby',
    category: 'Puppies',
    age: '5 months',
    personality: 'Curious and cautious in new surroundings.',
    dailyRoutine: 'Enjoys exploring at her own pace.',
    suitableHousehold: 'May suit a household that can introduce new places and people gradually.',
    image: siteImages.petRuby,
    alt: 'Illustrative photo of a five-month-old reddish-brown mixed-breed puppy with a cream muzzle and chest sitting beside a folded cream blanket',
  },

  // ADULT DOGS
  {
    id: 'pet-bailey',
    name: 'Bailey',
    category: 'Adult Dogs',
    age: '4 years',
    personality: 'Friendly and active.',
    dailyRoutine: 'Enjoys walks and settles after activity.',
    suitableHousehold: 'May suit a household that can provide regular exercise and downtime.',
    image: siteImages.dogWalking,
    alt: 'Illustrative photo of an active adult dog walking on a lead along a parkland path',
  },
  {
    id: 'pet-daisy',
    name: 'Daisy',
    category: 'Adult Dogs',
    age: '7 years',
    personality: 'Quiet and affectionate.',
    dailyRoutine: 'Enjoys gentle walks and resting near people.',
    suitableHousehold: 'May suit a household with a steady routine.',
    image: siteImages.petSitting,
    alt: 'Illustrative photo of a relaxed adult dog resting comfortably on a plush indoor bed',
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: 'dog-walking',
    title: 'Dog Walking',
    tagline: 'Walking services to help dogs stay active, stimulated, and happy when owners are busy.',
    description:
      'Our dog walking service provides purposeful, energetic outdoor exercise tailored to your dog’s age, pace, and temperament. Whether you are at work, managing study commitments, or running errands across Adelaide, we ensure your dog enjoys fresh air, healthy movement, and friendly human companionship.',
    image: siteImages.dogWalking,
    alt: 'Happy dog walking on a lead through a sunlit Adelaide parkland trail with handler',
    keyPoints: [
      'Tailored walking pace suited to your dog’s breed, size, and fitness level',
      'Fresh water bowl refresh upon return to your home',
      'Gentle paw wipe-down on wet or dusty Adelaide days',
      'Individual on-lead walking for safety and undivided attention',
      'Friendly post-walk update note after each session',
    ],
    idealFor: 'Dogs that need midday exercise, energy release, or regular outdoor sniffing routines while owners are away.',
    frequency: 'Available for regular weekly schedules or casual individual bookings.',
  },
  {
    id: 'in-home-feeding',
    title: 'In-Home Pet Feeding',
    tagline: 'Home visits to provide food and fresh water for cats and dogs in their familiar setting.',
    description:
      'Home visits allow your cats and dogs to maintain their usual dining habits without the stress of unfamiliar boarding environments. We visit your Adelaide residence to dispense precise food portions, wash and refill water bowls, and spend calm quality time ensuring your pet feels secure and comfortable.',
    image: siteImages.homeFeeding,
    alt: 'Domestic cat eating happily from a clean food dish in a bright Adelaide kitchen',
    keyPoints: [
      'Accurate portioning according to your specific feeding instructions',
      'Thorough water bowl washing and cold fresh water replacement',
      'Litter box scoop and tidy for indoor cats, or garden check for dogs',
      'Gentle affection, head scratches, and reassurance in familiar surroundings',
      'Prompt check-in update confirming your pet has eaten well',
    ],
    idealFor: 'Cats who prefer resting in their own home territory, and dogs requiring reliable mealtime support.',
    frequency: 'Morning, midday, or afternoon visits depending on your pet’s routine.',
  },
  {
    id: 'basic-pet-care',
    title: 'Basic Pet Care',
    tagline: 'General pet care support based on the pet’s daily needs and agreed arrangements.',
    description:
      'Every pet has unique daily rhythms. Our basic pet care service encompasses general daily support—ranging from interactive indoor playtime and gentle coat brushing to administering simple dietary supplements and checking home pet comfort. We work strictly according to your written guidelines.',
    image: siteImages.basicCare,
    alt: 'Friendly dog resting beside pet care basket and toys in a calm living room',
    keyPoints: [
      'Engaging indoor or backyard play sessions to alleviate boredom',
      'Light coat brushing and basic grooming maintenance',
      'Adherence to your pet’s unique dietary or supplement instructions',
      'Checking that outdoor gates, doors, and resting areas remain secure',
      'Peace-of-mind updates with pet photos and summary of the visit',
    ],
    idealFor: 'Pets needing company, sensory enrichment, or extra attention during extended workdays.',
    frequency: 'Customisable duration and visit intervals based on your personal care plan.',
  },
  {
    id: 'short-term-sitting',
    title: 'Short-Term Pet Sitting',
    tagline: 'Temporary pet care assistance when owners are unavailable or away from home.',
    description:
      'When you need to travel for a weekend, attend an all-day conference, or handle family commitments outside Adelaide, short-term pet sitting offers attentive, consistent care. Your pets remain in their comfortable environment with preserved sleeping and feeding routines.',
    image: siteImages.petSitting,
    alt: 'Relaxed dog comfortably resting on a plush bed during a short-term sitting arrangement',
    keyPoints: [
      'Preservation of your pet’s familiar sleeping, playing, and resting spaces',
      'Reduced stress compared to noisy commercial kennels or catteries',
      'Routine feeding, clean water refills, and regular toilet breaks',
      'Regular photo updates so you can travel with complete peace of mind',
      'Careful respect for your home, privacy, and property security',
    ],
    idealFor: 'Pet owners travelling for work, holidays, hospital appointments, or busy personal commitments.',
    frequency: 'Short-term single day, overnight, or multi-day arrangements by agreement.',
  },
];

export const faqsData: FaqItem[] = [
  {
    id: 'faq-pet-1',
    category: 'Pet Profiles & Care',
    question: 'How do I choose between a younger pet and an adult pet?',
    answer:
      "Compare the time you have for supervision and training, your household routine, and the individual pet's personality. Younger pets often need more frequent supervision. An adult pet's profile may describe an established routine that you can compare with your own.",
  },
  {
    id: 'faq-pet-2',
    category: 'Pet Profiles & Care',
    question: "What can I learn about the pet's current care?",
    answer:
      'Start with the profile for its daily routine and behaviour, then visit Care and Living Environment for examples of how cats and dogs are cared for.',
  },
  {
    id: 'faq-pet-3',
    category: 'Pet Profiles & Care',
    question: 'Can I tell whether a pet will get along with children or other pets?',
    answer:
      'Use the profile as a starting point. Before making a decision about a real pet, ask its carer about previous experience with children or other animals and how introductions are normally handled.',
  },
  {
    id: 'faq-pet-4',
    category: 'Pet Profiles & Care',
    question: 'What happens when I use the enquiry form?',
    answer:
      'The form lets you try the enquiry process using sample details. It shows a confirmation on the page. The details are not sent or stored.',
  },
  {
    id: 'faq-1',
    category: 'Booking & Process',
    question: 'How does a booking enquiry work in this demonstration?',
    answer:
      'You can try the enquiry workflow using our online demonstration form. Simply select a service or pet category, enter fictional contact details, preferred dates and a sample Adelaide suburb, then click Submit Demo Enquiry to see an on-page confirmation. No information is sent or stored, and no actual booking is created.',
  },
  {
    id: 'faq-2',
    category: 'Pet Care & Routines',
    question: 'What information is typically shared about a pet?',
    answer:
      'In a real care arrangement, owners usually share their pet’s name, breed, age, and general temperament. It is also helpful to include feeding routines, favourite toys or calming habits, any mobility or health considerations, and whether a dog walks well on a lead so carers can support the pet’s natural rhythm.',
  },
  {
    id: 'faq-3',
    category: 'Booking & Process',
    question: 'Does submitting the demo form confirm an actual booking?',
    answer:
      'No. Submitting the demonstration form does not create a booking, send an email, or save your details. In a real pet care service, an enquiry would be reviewed manually to confirm scheduling availability and pet suitability before any arrangement is finalised.',
  },
  {
    id: 'faq-4',
    category: 'Pet Care & Routines',
    question: 'Can I explore short-term pet care in the demo?',
    answer:
      'Yes, the Short-Term Pet Sitting option in this demonstration illustrates care for situations such as weekend getaways, long workdays, study periods, or personal commitments. You can test selecting single or multi-day sample dates in the demo enquiry form—no real booking or availability check takes place.',
  },
  {
    id: 'faq-5',
    category: 'Service Areas',
    question: 'How can I check example Adelaide suburb coverage?',
    answer:
      'You can visit our Service Areas page to browse example coverage regions across metropolitan Adelaide and filter by suburb or postcode. You can also test entering a fictional suburb in the demonstration enquiry form, though no actual availability checks are processed.',
  },
  {
    id: 'faq-6',
    category: 'Changes & Assistance',
    question: 'How do I clear or reset a demonstration enquiry?',
    answer:
      'Because the demonstration enquiry form never sends, stores, or locks in any information, nothing needs to be cancelled. You can use the Reset Form button or refresh the page at any time to clear the fields and try again with new fictional details.',
  },
];

export const adelaideServiceAreas: AdelaideArea[] = [
  {
    region: 'Central & Inner Adelaide',
    description: 'Central business district and immediate surrounding parkland suburbs.',
    suburbs: ['Adelaide CBD (5000)', 'North Adelaide (5006)', 'Bowden (5007)', 'Brompton (5007)', 'Medindie (5081)'],
    status: 'Covered',
  },
  {
    region: 'Eastern Suburbs',
    description: 'Leafy residential neighbourhoods and foothills communities east of the parklands.',
    suburbs: ['Norwood (5067)', 'Kensington (5068)', 'Burnside (5066)', 'Rose Park (5067)', 'St Peters (5069)', 'Magill (5072)', 'Dulwich (5065)'],
    status: 'Covered',
  },
  {
    region: 'Inner Southern Suburbs',
    description: 'Established south-side communities with active local walking reserves.',
    suburbs: ['Unley (5061)', 'Goodwood (5034)', 'Parkside (5063)', 'Hyde Park (5061)', 'Wayville (5034)', 'Millswood (5034)', 'Mitcham (5062)'],
    status: 'Covered',
  },
  {
    region: 'Western & Coastal Suburbs',
    description: 'Suburbs extending from the inner west towards Adelaide coastal areas.',
    suburbs: ['Mile End (5031)', 'Torrensville (5031)', 'Thebarton (5031)', 'Glenelg (5045)', 'West Lakes (5021)', 'Henley Beach (5022)', 'Fulham (5024)'],
    status: 'Covered',
  },
  {
    region: 'Inner Northern Suburbs',
    description: 'Family residential pockets and northern parkland corridors.',
    suburbs: ['Prospect (5082)', 'Walkerville (5081)', 'Ovingham (5082)', 'Fitzroy (5082)', 'Mawson Lakes (5095)', 'Enfield (5085)'],
    status: 'Covered',
  },
  {
    region: 'Outer Metro & Adelaide Hills Foothills',
    description: 'Surrounding communities across greater Adelaide and foothills locations.',
    suburbs: ['Marion (5043)', 'Campbelltown (5074)', 'Tea Tree Gully (5091)', 'Blackwood (5051)', 'Belair (5052)'],
    status: 'Subject to confirmation',
  },
];
