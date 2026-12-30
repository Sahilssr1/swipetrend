export const site = {
  name: 'Hitachi Air Conditioners',
  short: 'Hitachi',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://swipetrend.vercel.app',
  indexable: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  description:
    'Explore Hitachi split, window and cassette air conditioners for India: published specifications, running costs, room sizing and side-by-side comparison.',
  /** Set to false only once the brand owner has authorised the site. */
  concept: true,
  official: 'https://www.hitachiaircon.com/in',
  links: {
    dealers: 'https://www.hitachiaircon.com/in/where-to-buy',
    care: 'https://www.hitachiaircon.com/in/customer-care',
    contact: 'https://www.hitachiaircon.com/in/contact-us',
    escalation: 'https://www.hitachiaircon.com/in/management',
    resources: 'https://www.hitachiaircon.com/in/resources',
    ewaste: 'https://buy.hitachiaircon.in/images/eshop/E-Waste-and-Plastic-Waste.pdf',
    aircloud: 'https://www.hitachiaircon.com/in/ranges/ac-apps-controllers/aircloud-go',
  },
  care: {
    phone: '1860-233-4448',
    phoneHref: 'tel:18602334448',
    landline: '079-7141-4848',
    landlineHref: 'tel:+917971414848',
    whatsapp: '75678 84848',
    whatsappId: '917567884848',
    email: 'hitachi.customercare@in.bosch.com',
  },
  company: {
    name: 'Bosch Home Comfort India Ltd.',
    address: ['Hitachi Complex, Karan Nagar', 'Kadi, Dist. Mehsana 384 440', 'Gujarat, India'],
    phone: '02764-277571 / 72 / 73',
  },
} as const;

export const nav = [
  { href: '/air-conditioners', label: 'Range' },
  { href: '/technology', label: 'Technology' },
  { href: '/features', label: 'Features' },
  { href: '/business', label: 'Business' },
  { href: '/support', label: 'Support' },
  { href: '/about', label: 'About' },
] as const;

export const footerNav = [
  {
    title: 'Range',
    links: [
      { href: '/air-conditioners/signature', label: 'Signature Series' },
      { href: '/air-conditioners/toushi-plus', label: 'Toushi+' },
      { href: '/air-conditioners/senpai', label: 'Senpai' },
      { href: '/air-conditioners/kaze-plus', label: 'Kaze Plus' },
      { href: '/air-conditioners/cassette-inverter', label: 'Cassette Inverter' },
      { href: '/business#sidesmart', label: 'air365 SideSmart' },
    ],
  },
  {
    title: 'Decide',
    links: [
      { href: '/size-finder', label: 'Find your size' },
      { href: '/compare', label: 'Compare models' },
      { href: '/technology', label: 'Technology' },
      { href: '/features', label: 'Features' },
      { href: '/aircloud-go', label: 'airCloud Go app' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/support', label: 'Support' },
      { href: '/faqs', label: 'FAQs' },
      { href: '/contact', label: 'Contact' },
      { href: '/about', label: 'About' },
      { href: '/about-this-site', label: 'About this site and sources' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
] as const;
