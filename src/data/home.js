/**
 * All Home Page copy, taken verbatim from https://www.mybraziliandoctor.com.br/
 * Components stay presentational and receive this through props, so replacing
 * the content with the client's own text later is a one-file change.
 */

export const site = {
  name: 'My Brazilian Doctor',
  logoAlt: 'My Brazilian Doctor logo',
  tagline: 'Medical Care in English Anywhere in Brazil',
  bookingUrl:
    'https://live.vcita.com/site/rkvepjbyvlgm2ule/online-scheduling?service=xs8vp9hjq47qmkcw',
  googleReviewsUrl:
    'https://www.google.com/search?kgmid=/g/11k4v6zmrn#lrd=0x94ce597db9e8b35d:0xdd85efecfca769db,1,,,,',
  whatsapp: '+55 (11) 95116-2764',
  whatsappHref: 'https://wa.me/5511951162764',
  domain: 'www.mybraziliandoctor.com.br',
  blogUrl: 'https://www.mybraziliandoctor.com.br/blog',
  technicalDirector: 'Dr Fabio L Vieira',
  crm: 'CRM/SP-97046',
  copyright: 'Copyright My Brazilian Doctor 2023',
}

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'What We Treat',
    href: '/what-we-treat',
    children: [
      { label: 'Cough, Sore Throat & Sinusitis', href: '/cough-sore-throat-sinusitis' },
      { label: 'Urinary Tract Infection', href: '/urinary-tract-infection' },
      { label: 'Food poisoning & Diarrhoea', href: '/food-poisoning-diarrhoea' },
      { label: 'Skin Rash', href: '/skin-rash' },
      { label: 'Pink Eye', href: '/pink-eye' },
      { label: 'STD', href: '/std' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'How it Works', href: '/how-it-works' },
  { label: 'Our Medical Consultant', href: '/our-medical-consultant' },
  { label: 'Booking & Price', href: '/booking-price' },
  { label: 'FAQ', href: '/faq' },
]

export const hero = {
  title: 'My Brazilian Doctor - Online Doctor Appointment in Brazil',
  intro:
    'Avoid long hospital waits and language barriers. Get professional medical care online, with digital prescriptions issued when needed, valid nationwide.',
  reviewsCount: '200+ verified reviews',
  reviewsLinkPrefix: 'See patient reviews on',
  reviewsLinkLabel: 'Google',
  image: {
    alt: 'Pink smartphone with a stethoscope, representing medical teleconsultation for English speakers',
    src: '/images/hero-480.webp',
    srcSet:
      '/images/hero-320.webp 320w, /images/hero-480.webp 480w, /images/hero-640.webp 640w, /images/hero-960.webp 960w',
    sizes: '(max-width: 767px) 68vw, (max-width: 1024px) 42vw, 460px',
    width: 480,
    height: 466,
  },
}

export const intro = {
  title: 'Medical Consultations online for Tourists & Expats in Brazil',
  subtitle:
    'Access same-day online medical care in Brazil. When indicated, receive a digital prescription valid at any local pharmacy.',
}

export const offers = {
  eyebrow: 'Step-by-step',
  title: 'My Brazilian Doctor offers:',
  cta: 'Book now',
  items: [
    {
      id: 'appointment',
      title: 'Same day hassle-free Doctor appointment on the comfort of your place',
      text: 'Teleconsultation via video call with a doctor in Brazil, distinct from the advice-only teleorientation typically provided by insurance companies. Easy and effective, this approach helps you solve common health problems through personalized care.',
      image: {
        alt: 'Blue document with a small clock icon, suggesting a time-related file or deadline reminder',
        src: '/images/icon-appointment-180.webp',
        srcSet: '/images/icon-appointment-180.webp 180w, /images/icon-appointment-360.webp 360w',
      },
    },
    {
      id: 'prescription',
      title: 'Online medical prescription, labs request and health certificates signed digitally',
      text: 'After your appointment, when clinically appropriate, your doctor issues the relevant documents — such as a prescription or lab request — with digital certification. These documents are valid in accordance with local health authorities.',
      image: {
        alt: 'Blue document icon with a plus sign in a light blue circle',
        src: '/images/icon-prescription-180.webp',
        srcSet: '/images/icon-prescription-180.webp 180w, /images/icon-prescription-360.webp 360w',
      },
    },
    {
      id: 'followup',
      title: 'Comprehensive support and follow-up with physician access',
      text: 'Our admin support can provide the information on how our service works, on the comfort of where you are. After medical appointment you can have one follow-up call with your Doctor in Brazil and, if needed, you can have a referral letter.',
      image: {
        alt: 'Blue user profile icon with a plus sign badge on a light background',
        src: '/images/icon-followup-180.webp',
        srcSet: '/images/icon-followup-180.webp 180w, /images/icon-followup-360.webp 360w',
      },
    },
  ],
}

export const video = {
  id: '-1OKFA1qrGE',
  title: 'My Brazilian Doctor',
  label: 'Play the My Brazilian Doctor presentation video',
}

/** Long-form editorial blocks, in the same order as the reference page. */
export const articles = [
  {
    id: 'hassle-free',
    title: 'Doctor in Brazil: Hassle-Free Telemedicine with My Brazilian Doctor',
    body: 'Navigating healthcare in a foreign country can be daunting due to the language barriers, long waiting times, unfamiliar environments, and the potential for substantial costs. This is where My Brazilian Doctor steps in, an online clinic which is streamlining medical care for English-speaking visitors in Brazil with its telemedicine services.',
  },
  {
    id: 'language-barriers',
    title: 'Medical Appointment in Brazil: Breaking Language Barriers and Avoiding Long Waits',
    body: "At My Brazilian Doctor, we understand that communication is crucial to effective healthcare. With English being the primary language for our medical appointment and support, we've eliminated the language barriers that most foreign patients face in Brazilian hospitals and Walk In Clinics. In addition, we offer same-day medical appointments, eliminating the stress of long waits and phone calls booking.",
  },
  {
    id: 'doctor-near-me',
    title: 'Doctor Near Me: Telemedicine Offers an Effective Solution everywhere in Brazil',
    body: 'If you are looking for an English-speaking physician in Brazil, searching a doctor can be a challenging task. The number of doctors who can communicate efficiently in English is lower than usually assumed, even in the biggest Brazilian capitals. With our services, you can consult with a doctor registered in Brazil who speaks English and experience the ease of receiving online prescription notes that are valid at any pharmacy in the country. We understand the availability of medications in Brazil, ensuring you receive the appropriate medication tailored to your needs. Beyond prescriptions, we go the extra mile to assist you in navigating the healthcare system, providing guidance on additional exams or specialist referrals when necessary. Trust us to deliver reliable healthcare services with convenience and expertise through telehealth.',
  },
  {
    id: 'personalised-care',
    title: 'Online medical clinic with Personalised Care',
    body: "Understanding that each patient is unique, we provide a personalised approach to healthcare. Our online clinic accommodates the diversity of our patients, being sensitive to different cultural, religious, and social contexts. We offer ample time for patients to express their cultural preferences, ensuring the care we provide is not only medical but also respectful of each individual's identity and comfort.",
  },
  {
    id: 'healthcare-partner',
    title: 'Online Clinic: Your Healthcare Partner Anywhere in Brazil',
    body: "Our commitment to your health doesn't end when you leave Brazil. We continue to provide care, offering consultation summary and follow-up to ensure the continuity of care with your healthcare provider back home, if you need it. Our approach is not limited to a location, an advantage of GP online (General Practitioner); rather, we see ourselves as your healthcare partner, regardless of where you are in Brazil and support when you are back to your home country.",
  },
  {
    id: 'easy-booking',
    title: 'Online Doctor Appointment: Easy Booking Process',
    body: 'Starting your health journey with My Brazilian Doctor is as easy as one, two, three. Visit our Booking page, choose a convenient date and slot, and provide your name, phone number, and email. For those requiring urgent care, we can offer customized slots upon request. The final step is the payment of the consultation fee through a secure link. If you possess travel or health insurance, we will provide a document to facilitate your request for reimbursement of the consultation fee.',
  },
]

/** Slider content: the conditions listed under "What We Treat" on the reference. */
export const conditions = {
  eyebrow: 'What We Treat',
  title: 'Common health problems we solve online',
  items: [
    {
      id: 'cough',
      title: 'Cough, Sore Throat & Sinusitis',
      text: 'Respiratory complaints assessed by video, with a prescription issued when clinically appropriate.',
      href: '/cough-sore-throat-sinusitis',
    },
    {
      id: 'uti',
      title: 'Urinary Tract Infection',
      text: 'Rapid evaluation of urinary symptoms, including lab requests valid at Brazilian laboratories.',
      href: '/urinary-tract-infection',
    },
    {
      id: 'food-poisoning',
      title: 'Food poisoning & Diarrhoea',
      text: 'A frequent problem for travellers in Brazil, managed with hydration guidance and medication when needed.',
      href: '/food-poisoning-diarrhoea',
    },
    {
      id: 'skin-rash',
      title: 'Skin Rash',
      text: 'Skin reactions, bites and rashes reviewed by video, with treatment adapted to what is available locally.',
      href: '/skin-rash',
    },
    {
      id: 'pink-eye',
      title: 'Pink Eye',
      text: 'Conjunctivitis assessed remotely, with a digital prescription valid at any pharmacy in the country.',
      href: '/pink-eye',
    },
    {
      id: 'std',
      title: 'STD',
      text: 'Confidential consultation on sexually transmitted diseases, testing guidance and referral when necessary.',
      href: '/std',
    },
  ],
}

export const booking = {
  eyebrow: 'Booking',
  title: 'Request your online appointment',
  subtitle:
    'Provide your name, phone number and email. For those requiring urgent care, we can offer customized slots upon request.',
  reasons: [
    'Cough, Sore Throat & Sinusitis',
    'Urinary Tract Infection',
    'Food poisoning & Diarrhoea',
    'Skin Rash',
    'Pink Eye',
    'STD',
    'Other',
  ],
  successTitle: 'Appointment request received',
  successText:
    'Our admin support will contact you shortly on the phone number you provided to confirm your slot.',
}

export const closing = {
  ctaFaq: 'FAQs',
  body: 'At My Brazilian Doctor, we aim to make healthcare simple, accessible, and efficient for English-speaking visitors in Brazil. With our telemedicine services, you receive care that is personal, culturally sensitive, and ultimately human. Start your health journey with us today and experience the future of healthcare: an online clinic that is easy to access wherever you are in Brazil.',
  cta: 'Book now',
  reviewsImage: {
    alt: 'Google rating for My Brazilian Doctor: 5.0 stars from more than 200 reviews',
    src: '/images/google-reviews-797.webp',
    srcSet: '/images/google-reviews-400.webp 400w, /images/google-reviews-797.webp 797w',
    sizes: '(max-width: 767px) 90vw, 682px',
    width: 797,
    height: 171,
  },
}

export const footer = {
  headline: 'Trusted medical care for foreigners in Brazil',
  rating: 'Rated 5.0 by 200+ global patients',
  reviewsLink: 'See all reviews on Google',
  contactLabel: 'Contact us',
  whatsappLabel: 'Whatsapp',
  blogLabel: 'Visit our Blog',
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  directorLabel: 'Technical Director:',
}
