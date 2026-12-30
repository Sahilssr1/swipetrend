/** Test conditions behind every performance figure on the site, as published by the manufacturer. */
const base = 'https://www.hitachiaircon.com/in';
export type NoteId = keyof typeof notes;
export const notes = {
  airflow: {
    text: 'Two identical units were compared, with and without FrostWash, in a test chamber simulating about two years of dust and oil build-up in a typical home. The unit without FrostWash lost 18% of its airflow performance; the unit with it lost 6%. Tested at Bosch Home Comfort Japan (Tochigi factory), Nov/Dec 2021.',
    url: `${base}/ranges/inverter-split-acs/signature-series`,
  },
  hygiene: {
    text: '99.0% removal of virus and bacteria and 95.0% removal of mould on the heat exchanger, tested by Kitasato Research Center of Environmental Science on model RAS-X22K after operating FrostWash once.',
    url: `${base}/ranges/inverter-split-acs/signature-series`,
  },
  eev: {
    text: 'Compares the 1.0 TR 5-star RAS.V512PCDIST with the 1.0 TR 5-star RAS.V512PCBISH1. Bosch Home Comfort India internal test result.',
    url: `${base}/ranges/inverter-split-acs/signature-series`,
  },
  heat: {
    text: 'The 54 °C operating temperature follows Bosch Home Comfort India Ltd. internal testing standards and may vary from model to model.',
    url: `${base}/ranges/inverter-split-acs/toushiplus`,
  },
  throw: {
    text: 'Air throw is 24 m for the 1050 mm chassis, 18 m for 950 mm and 10 m for 780 mm, in fan mode. The 24 m claim refers to a fan speed of 1200 rpm creating an air velocity of 0.15 m/s or more. Distance varies with fan speed, placement, furniture and other factors.',
    url: `${base}/ranges/inverter-split-acs/toushiplus`,
  },
  xpandable: {
    text: 'Xpandable+ is started with the Powerful mode button on the remote; the indoor fan runs at Auto, Super High or High while it operates. Extra capacity varies from model to model.',
    url: `${base}/ranges/inverter-split-acs/toushiplus`,
  },
  energy: {
    text: 'Annual energy use is the figure published for each model under Bureau of Energy Efficiency (BEE) norms, which assume 1,600 hours of cooling a year. Your own use will differ.',
    url: 'https://beeindia.gov.in/sites/default/files/Schedule_24_LCAC.pdf',
  },
  default24: {
    text: 'Star-labelled room air conditioners made or sold in India must ship with a 24 °C default setting (Ministry of Power notification, in force since 1 January 2020).',
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1598508',
  },
  sizing: {
    text: 'Uses the rule in Hitachi India’s capacity guide: room area in square feet × 120 BTU. Treat the result as a starting point. A dealer should confirm it on site.',
    url: `${base}/magazine/how-to-calculate-the-room-air-conditioner-capacity-requirement-based-on-square-feet`,
  },
  inverter: {
    text: 'Manufacturer’s statement comparing inverter air conditioning with other systems.',
    url: `${base}/ranges/inverter-split-acs`,
  },
  company: { text: 'Company figures as published by Hitachi Cooling & Heating India.', url: `${base}/about` },
  vrf: {
    text: 'SideSmart figures as published on the product page. Capacity and efficiency depend on the combination of modules.',
    url: `${base}/ranges/vrf-systems/sidesmarttm`,
  },
  cost: {
    text: 'The energy cost estimator is not available on every model.',
    url: `${base}/ranges/ac-apps-controllers/aircloud-go`,
  },
} as const;
