// ---------------------------------------------------------------------------
// All salon details live in this one file.
// Anything marked TODO is a placeholder the founders need to confirm.
// While `draft` is true, a notice shows at the top of every page.
// ---------------------------------------------------------------------------

export const salon = {
  draft: true,

  name: 'Jiya Eyebrow Threading and Spa',
  shortName: 'Jiya',
  tagline: 'Brows shaped by a single thread.',
  intro:
    'Threading, tinting, waxing and facials, done carefully by people who have practised the craft for years. Walk in, or book a time that suits you.',

  instagram: {
    handle: 'jiya_eyebrowthreding_and_spa',
    url: 'https://www.instagram.com/jiya_eyebrowthreding_and_spa/',
  },

  // TODO: confirm address, phone and email
  address: {
    line1: '123 Example Street', // TODO
    line2: 'Suite 4', // TODO
    city: 'Your City', // TODO
    region: 'ST', // TODO
    postcode: '00000', // TODO
    mapUrl: 'https://maps.google.com/?q=Jiya+Eyebrow+Threading+and+Spa', // TODO: exact Google Maps link
  },
  phone: '(555) 010-0000', // TODO
  phoneHref: 'tel:+15550100000', // TODO
  email: 'hello@example.com', // TODO

  // TODO: confirm opening hours
  hours: [
    { days: 'Monday to Friday', time: '10:00 am to 7:30 pm' },
    { days: 'Saturday', time: '10:00 am to 7:00 pm' },
    { days: 'Sunday', time: '11:00 am to 5:00 pm' },
  ],

  // Booking and payments. Leave a URL empty ('') until the account exists;
  // the site then shows the option as "coming soon" instead of a broken link.
  booking: {
    url: '', // TODO: booking page link (e.g. Square Appointments, Fresha, Booksy)
  },
  payments: {
    cardUrl: '', // TODO: Stripe or Square payment link
    cryptoUrl: '', // TODO: Coinbase Commerce checkout link
    cryptoCoins: 'Bitcoin, Ethereum and USDC', // TODO: confirm which coins
  },
};

// TODO: replace every sample price and duration with the real menu.
export const menu = [
  {
    group: 'Threading',
    note: 'Our main craft. Cotton thread, no chemicals, gentle on sensitive skin.',
    items: [
      { name: 'Eyebrows', price: 12, minutes: 10 },
      { name: 'Upper lip', price: 7, minutes: 5 },
      { name: 'Lower lip', price: 5, minutes: 5 },
      { name: 'Chin', price: 8, minutes: 5 },
      { name: 'Forehead', price: 6, minutes: 5 },
      { name: 'Sides of face', price: 12, minutes: 10 },
      { name: 'Full face, without brows', price: 35, minutes: 25 },
      { name: 'Full face, with brows', price: 45, minutes: 30 },
    ],
  },
  {
    group: 'Tinting and lashes',
    note: 'A quick patch test is recommended before your first tint.',
    items: [
      { name: 'Eyebrow tint', price: 15, minutes: 15 },
      { name: 'Eyelash tint', price: 20, minutes: 20 },
      { name: 'Lash lift', price: 60, minutes: 45 },
      { name: 'Brow lamination', price: 65, minutes: 45 },
    ],
  },
  {
    group: 'Waxing',
    note: '',
    items: [
      { name: 'Underarms', price: 15, minutes: 10 },
      { name: 'Half arms', price: 25, minutes: 15 },
      { name: 'Full arms', price: 35, minutes: 20 },
      { name: 'Half legs', price: 30, minutes: 20 },
      { name: 'Full legs', price: 50, minutes: 35 },
    ],
  },
  {
    group: 'Facials and spa',
    note: 'A quiet room, warm towels, and time set aside just for you.',
    items: [
      { name: 'Mini facial', price: 40, minutes: 30 },
      { name: 'Signature facial', price: 70, minutes: 60 },
      { name: 'Fruit facial', price: 60, minutes: 50 },
      { name: 'Henna, simple design', price: 15, minutes: 15 },
    ],
  },
];

export const navLinks = [
  { href: '/services/', label: 'Services and prices' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Visit us' },
];
