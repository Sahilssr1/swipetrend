/** From the Swipetrend Pvt. Ltd. company profile. Don't add clients, numbers or claims that aren't in it. */
export const glance: [string, string][] = [
  ['Company', 'Swipetrend Pvt. Ltd.'], ['Established', '2022'], ['Director', 'Mr. Pankaj Singh'], ['Team', '20+ people'], ['Projects', '50+'], ['Reported turnover', '₹4 crore+'], ['Based in', 'Patna, Bihar'],
];
export const services: { id: string; title: string; body: string; where: string; gets: string[]; link?: [string, string] }[] = [
  { id: 'residential', title: 'Residential air conditioning', body: 'Room-by-room recommendations, split and inverter ACs, installation planning and maintenance support.', where: 'Homes, apartments and residential buildings', gets: ['Advice for each room', 'Split and inverter ACs', 'Installation planning', 'Maintenance support'], link: ['See home ACs', '/air-conditioners?type=inverter,fixed,window'] },
  { id: 'commercial', title: 'Commercial HVAC', body: 'Cooling matched to the opening hours, the number of people and the heat in the building.', where: 'Offices, showrooms, shops and meeting spaces', gets: ['Matched to your opening hours', 'Sized for the number of people', 'Planned around heat in the building'], link: ['For business', '/business'] },
  { id: 'vrf', title: 'VRF and multi-zone', body: 'One system for many zones, with flexible indoor-unit combinations, coordinated for the whole building.', where: 'Multi-floor buildings and hotels', gets: ['One system for many zones', 'A mix of indoor units', 'Coordinated floor by floor'], link: ['See SideSmart VRF', '/business#sidesmart'] },
  { id: 'cassette', title: 'Ductable and cassette', body: 'Ducted air conditioning and ceiling cassettes, where the cooling should be spread out or kept out of sight.', where: 'Halls, stores and offices with false ceilings', gets: ['Ducted ACs, hidden above the ceiling', 'Ceiling cassettes', 'Cooling spread across the hall'], link: ['See cassettes', '/air-conditioners/cassette-inverter'] },
  { id: 'supply', title: 'Equipment supply', body: 'Product selection, quotations, BOQ support, equipment coordination and delivery planning.', where: 'Builders, consultants and project teams', gets: ['Product selection and quotations', 'BOQ support', 'Delivery planning'] },
  { id: 'service', title: 'Installation and service', body: 'Installation coordination, piping and drainage, allied materials, troubleshooting and maintenance, depending on the project scope.', where: 'New sites and existing systems', gets: ['Installation coordination', 'Piping and drainage', 'Troubleshooting and maintenance'], link: ['Get help', '/support'] },
];
export const steps: [string, string][] = [
  ['We talk about the space', 'Room sizes, how many people use it, which way it faces, and your budget.'],
  ['We help you choose', 'Equipment and system options, with a quotation or a BOQ.'],
  ['We plan the site', 'Installation materials, and coordination with civil, electrical and ceiling work.'],
  ['We follow up', 'Handover and service follow-up, as agreed in the scope.'],
];
export const values: [string, string][] = [
  ['Customer first', 'We listen carefully, then work towards a practical answer for the space, the budget and the way it is used.'],
  ['Professional coordination', 'Clear communication and planning between clients, vendors, site teams and everyone else involved.'],
  ['Quality-conscious work', 'Responsible product selection, careful installation practices and attention to the details that matter.'],
  ['Accountability', 'Clarity in what we commit to, how we document it and how we follow up.'],
  ['Continuous learning', 'We keep developing our understanding of HVAC products, projects and what good service means.'],
];
export const sectors: [string, string][] = [
  ['Government and public', 'Public buildings, offices, training facilities and institutional premises.'],
  ['Banking and finance', 'Branches, offices and training facilities, with customer areas and staff spaces.'],
  ['Hotels and hospitality', 'Guest rooms, banquet and dining spaces, lobbies and back-of-house areas.'],
  ['Healthcare', 'Hospitals and healthcare facilities, planned around how each room is used.'],
  ['Education', 'Schools, colleges, classrooms, administrative areas and training centres.'],
  ['Commercial and retail', 'Showrooms, malls, salons, offices and shops.'],
  ['Residential', 'Homes, flats, apartment projects and residential developments.'],
];
export const references: { group: string; items: [string, string?][] }[] = [
  { group: 'Banking and finance', items: [['Bank of Baroda', 'Including a training centre'], ['Punjab National Bank'], ['Bank of India'], ['Canara Bank'], ['NABARD']] },
  { group: 'Government and institutional', items: [['Secretariat training centre', 'Gaya'], ['Training centre', 'Patliputra'], ['Railway site', 'Maurya Lok'], ['Government hospital', 'Gaya'], ['Hospital site', 'Khagaul']] },
  { group: 'Hotels and commercial', items: [['BP Palace', 'Hotel and banquet hall'], ['Patliputra Hotel', 'Patna, ongoing'], ['PKS Hotel', 'Buxar'], ['JD Mall'], ['BOB Salon'], ['Dadan Handi']] },
  { group: 'Education and residential', items: [['Schools and colleges', 'Darbhanga'], ['Educational premises', 'Patna'], ['Apartment projects', 'More than five']] },
];
