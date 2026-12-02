// Central business info. Everything marked TODO is a placeholder to replace.

export const site = {
  name: "KJ's Eagles Nest Learning Center",
  shortName: "KJ's Eagles Nest",
  tagline: 'Infant care, preschool, and before and after school programs in Connecticut.',


  phone: '(475) 233-2918',
  phoneHref: 'tel:+14752332918',
  email: 'KJsEaglesNest@gmail.com',
  address: {
    street: '553 Plank Rd',
    city: 'Waterbury',
    state: 'CT',
    zip: '06705',
  },

  hours: [
    { days: 'Monday to Friday', time: '7:30 AM to 5:30 PM' },
    { days: 'Saturday and Sunday', time: 'Closed' },
  ],

  // TODO: CT Office of Early Childhood license number
  licenseNumber: 'DCCC-70566',

  // TODO: Waterbury public schools whose buses drop off here
    // Waterbury public schools whose buses drop off at the center
  busRoutes: [
    { name: 'H.S. Chase Elementary School', url: 'https://chase.waterbury.k12.ct.us/' },
    { name: 'Roberto Clemente International Dual Language School', url: 'https://international.waterbury.k12.ct.us/' },
    { name: 'Waterbury Arts Magnet School', url: 'https://wams.waterbury.k12.ct.us/' },
    { name: 'Rotella Interdistrict Magnet School', url: 'https://rotella.waterbury.k12.ct.us/' },
    { name: 'Margaret M. Generali Elementary School', url: 'https://generali.waterbury.k12.ct.us/' },
    { name: 'John G. Gilmartin Elementary School', url: 'https://gilmartin.waterbury.k12.ct.us/' },
  ],

  enrollmentPacketUrl: '/documents/enrollment-packet.pdf',
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
export const directionsUrl = `https://maps.app.goo.gl/Q1XgRjZJzk8tFXAY8`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/early-learning-program/', label: 'Early Learning Program' },
  { href: '/preschool/', label: 'Pre-School' },
  { href: '/faqs/', label: "FAQ's" },
  { href: '/staff/', label: 'Staff' },
  { href: '/contact/', label: 'Contact Us' },
] as const;

export const programs = [
  {
    name: 'Infant',
    ages: '6 weeks to 1 year',
    summary: 'Nurturing, individualized care that follows your baby’s natural feeding and sleep schedule, with plenty of one-on-one attention.',
    href: '/early-learning-program/#infant',
  },
  {
    name: 'Waddler',
    ages: '10 months to 2 years',
    summary: 'A safe space for little ones to crawl, cruise, explore, and take those exciting first steps — while building early language and communication skills.',
    href: '/early-learning-program/#waddler',
  },
  {
    name: 'Toddler',
    ages: '2 to 3 years',
    summary: 'Play-based learning, growing independence, simple routines, and lots of opportunities to practice sharing, communicating, and being a good friend.',
    href: '/early-learning-program/#toddler',
  },
  {
    name: 'Pre-K',
    ages: '2 years 9 months to 5 years',
    summary: 'Purposeful learning and play designed to build confidence, independence, and kindergarten readiness, guided by the Connecticut Early Learning and Development Standards.',
    href: '/preschool/',
  },
] as const;
