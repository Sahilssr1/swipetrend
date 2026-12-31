export const site = {
  name: 'Swipetrend',
  legal: 'Swipetrend Pvt. Ltd.',
  tagline: 'Engineering comfort. Delivering confidence.',
  /** Last real change to the pages (sitemap), and to the four policies. */
  updated: '2026-12-31', policies: '2026-12-31',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://swipetrend.vercel.app',
  indexable: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
  description: 'Swipetrend is a Hitachi Exclusive Brand Store and HVAC company in Patna. Compare Hitachi ACs, find the right size, and plan cooling for homes, offices, hotels and institutions.',
  phones: [{ label: '+91 98357 43417', href: 'tel:+919835743417' }, { label: '+91 99731 46145', href: 'tel:+919973146145' }],
  whatsappId: '919835743417',
  email: 'swipetrendhitachisalesb2022@gmail.com',
  // cid is the store's own Google listing ("hitachi swipe trend"), taken from the link the client sent.
  store: { title: 'Hitachi Exclusive Brand Store', lines: ['Sobha Palace, near Tribhuvan More', 'Danapur–Khagaul Road, Mustafpur', 'Patna, Bihar'], map: 'https://www.google.com/maps?cid=13722684297078197513', google: { rating: '5.0', reviews: 43 /* read off the listing on 31 Dec 2026; update both together */ }, directions: 'https://www.google.com/maps/dir/?api=1&destination=Sobha+Palace%2C+Danapur+Khagaul+Road%2C+Tribhuwan+More%2C+Mustafapur%2C+Patna%2C+Bihar+801105', embed: 'https://www.google.com/maps?cid=13722684297078197513&output=embed' },
  office: { title: 'Corporate office', lines: ['182B, S.K. Puri, Boring Road', 'Patna 800001, Bihar'], map: 'https://www.google.com/maps/search/?api=1&query=182B+SK+Puri+Boring+Road+Patna+800001' },
  /** Hitachi's own service channels, for product warranty and complaints. */
  hitachi: {
    phone: '1860-233-4448', phoneHref: 'tel:18602334448', whatsapp: '75678 84848', whatsappId: '917567884848', email: 'hitachi.customercare@in.bosch.com',
    care: 'https://www.hitachiaircon.com/in/customer-care', escalation: 'https://www.hitachiaircon.com/in/management', resources: 'https://www.hitachiaircon.com/in/resources',
    ewaste: 'https://buy.hitachiaircon.in/images/eshop/E-Waste-and-Plastic-Waste.pdf', aircloud: 'https://www.hitachiaircon.com/in/ranges/ac-apps-controllers/aircloud-go',
  },
} as const;

export const nav = [
  { href: '/air-conditioners', label: 'Residential', hint: 'ACs for homes and small shops', menu: 'residential' },
  { href: '/business', label: 'Commercial', hint: 'Ducted, multi-room and VRF', menu: 'commercial' },
  { href: '/showroom', label: 'Showroom', hint: 'Walk through our store in 3D' },
  { href: '/services', label: 'Services', hint: 'Choosing, fitting and upkeep' },
  { href: '/projects', label: 'Projects', hint: 'Banks, hotels and homes' },
  { href: '/technology', label: 'Technology', hint: 'How the cooling works' },
  { href: '/about', label: 'About', hint: 'A Patna company since 2022' },
] as const satisfies readonly { href: string; label: string; hint: string; menu?: 'residential' | 'commercial' }[];

export const footerNav = [
  { title: 'Residential', links: [
    { href: '/air-conditioners?type=inverter', label: 'Inverter split ACs' }, { href: '/air-conditioners?type=fixed', label: 'Non-inverter split ACs' }, { href: '/air-conditioners?has=hotcold', label: 'Hot & cold ACs' }, { href: '/air-conditioners?type=window', label: 'Window ACs' }, { href: '/air-conditioners?type=cassette', label: 'Cassette ACs' }, { href: '/aircloud-go', label: 'airCloud Go app' }] },
  { title: 'Commercial', links: [
    { href: '/business#split', label: 'Commercial split systems' }, { href: '/business#vrf', label: 'VRF systems' }, { href: '/business#indoor', label: 'VRF indoor units' }, { href: '/business/controllers', label: 'Controllers' }, { href: '/business#air', label: 'Indoor air quality' }, { href: '/business#chillers', label: 'Chillers' }, { href: '/projects', label: 'Our projects' }] },
  { title: 'Choose', links: [
    { href: '/size-finder', label: 'Find your size' }, { href: '/compare', label: 'Compare models' }, { href: '/technology', label: 'Technology' }, { href: '/features', label: 'Features' }] },
  { title: 'Swipetrend', links: [
    { href: '/showroom', label: '3D showroom' }, { href: '/services', label: 'Services' }, { href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }, { href: '/support', label: 'Support' }, { href: '/faqs', label: 'FAQs' }] },
] as const;

export const legalNav = [
  { href: '/privacy', label: 'Privacy Policy' }, { href: '/terms', label: 'Terms & Conditions' }, { href: '/cookies', label: 'Cookie Policy' }, { href: '/disclaimer', label: 'Disclaimer' }, { href: '/about-this-site', label: 'Sources and pictures' },
] as const;
