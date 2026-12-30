import raw from './models.json';

export type Feature =
  | 'iceclean' | 'wifi' | 'hybrid' | 'hotcold' | 'swing4' | 'duallouver' | 'xpandable' | 'longthrow' | 'eev' | 'display' | 'softdry' | 'silent' | 'octa' | 'tropical'
  | 'copper' | 'filterclean' | 'superfine' | 'nano' | 'backlight' | 'powerful' | 'mymode' | 'sleep' | 'timer' | 'stabfree' | 'hydrophilic'
  | 'eco' | 'supersilent' | 'restart' | 'autofan' | 'dry';
export type FamilyId = 'signature' | 'sumo' | 'yoshi' | 'izen' | 'toushi-plus' | 'shizen' | 'senpai' | 'shizuka' | 'kaze-plus' | 'cassette-inverter' | 'cassette-1way' | 'cassette-fixed';
export type Finish = 'grey' | 'silver' | 'marble';
export type Kind = 'Inverter split' | 'Fixed-speed split' | 'Window' | 'Cassette';

/** `null` means the maker's catalogue does not give the value. The site then says so or leaves the row out. */
export interface Model {
  id: string; family: FamilyId; name: string; code: string; finish: Finish | null; stars: number;
  /** Which 3D model shows it: a file in public/ac3d. Signature Series uses its finish instead. */
  body: string | null;
  /** Nominal size class read from the model number. */
  tons: number; btu: number; watts: number; maxWatts: number | null; heatWatts: number | null; iseer: number; kwh: number; cfm: number | null; db: number | null;
  inputW: number | null; amps: number | null; compressor: string | null; refrigerant: string | null; dims: number[] | null; odu: number[] | null;
  warranty: { compressor?: string; pcb?: string; machine?: string };
  features: Feature[]; specs: [string, [string, string, string][]][];
}
export const models = raw as unknown as Model[];
export const modelById = (id: string) => models.find(m => m.id === id);

export type FamilyNote = 'airflow' | 'throw' | 'heat' | 'xpandable' | 'eev';
export interface Family {
  id: FamilyId; name: string; kanji?: string; kind: Kind;
  line: string; intro: string; best: string; highlights: { title: string; body: string; note?: FamilyNote }[];
  /** Where the numbers come from. */
  source: string; url?: string;
}
const src = 'https://www.hitachiaircon.com/in/ranges';
const rac = 'Hitachi India’s room air conditioner catalogue, 2026';
const cass = 'Hitachi India’s cassette catalogue, October 2026';
const eev = { title: 'Precise refrigerant control', body: 'EEV Precision Cool meters the refrigerant to match the room. Up to 17% higher performance in high outdoor conditions.', note: 'eev' } as const;
const octa = { title: 'Eight sensors', body: 'Octa Sensor reads the room and the machine together, which keeps the control steady.' };
export const families: Family[] = [
  {
    id: 'signature', name: 'Signature Series', kind: 'Inverter split',
    line: 'Three finishes. One of them is marble.',
    intro: 'A split AC you choose the way you choose a tap or a light. Magnum Grey, Brushed Silver or Marble, each as a 3-star or 5-star inverter.',
    best: 'Living rooms and bedrooms where the unit is on show',
    highlights: [
      { title: 'Washes its own coil', body: 'iceClean, powered by FrostWash, freezes the indoor coil and lets the melt carry dust away.', note: 'airflow' },
      { title: 'Eight sensors', body: 'Octa Sensor reads temperature, humidity, occupancy and system health, then fine-tunes the cooling.' },
      { title: 'Wi-Fi built in', body: 'Every Signature model is ready for the airCloud Go app, with no adapter to buy.' },
      { title: 'Finer refrigerant control', body: 'An electronic expansion valve meters refrigerant instead of a fixed opening. Up to 17% higher performance in tough conditions.', note: 'eev' },
    ],
    source: 'Hitachi India’s Signature Series page, December 2026', url: `${src}/inverter-split-acs/signature-series`,
  },
  {
    id: 'sumo', name: 'Sumo', kanji: '相撲', kind: 'Inverter split',
    line: 'For rooms that never get a break.',
    intro: 'The heavy-duty Hitachi split, made for harsh summers. Three models from 5.4 to 7 kW, all 1050 mm wide with a rose-gold band.',
    best: 'Large or sun-facing rooms, and top floors',
    highlights: [
      { title: 'Dual louver', body: 'Two louvres shape the air as it leaves, for better distribution and coverage.' },
      { title: 'Hybrid Convertible', body: 'It adjusts capacity by itself. You can also set it by hand, from 65% to 110%, on the remote.' },
      { title: 'Wi-Fi and energy tracker', body: 'Control it from a phone or by voice, and watch how much power it uses in airCloud Go.' }, eev,
    ],
    source: rac,
  },
  {
    id: 'toushi-plus', name: 'Toushi+', kanji: '闘士', kind: 'Inverter split',
    line: 'More people in the room? It notices.',
    intro: 'The widest choice in the range: nine Toushi and Toushi+ inverters from 1 to 1.8 tons, with a plain white front that goes with anything.',
    best: 'Family rooms, and anyone choosing on running cost',
    highlights: [
      { title: 'Xpandable+ or Hybrid Convertible', body: 'The 3-star models raise their capacity when the room fills up. The 5-star and Wi-Fi models also let you set the capacity yourself.', note: 'xpandable' },
      { title: 'Reaches the far wall', body: 'Air travels up to 24 m from the widest chassis, with four-way swing to spread it.', note: 'throw' },
      { title: 'Built for peak summer', body: 'Designed to keep working in outdoor temperatures of up to 54 °C.', note: 'heat' },
      { title: 'Quieter blades', body: 'The Wave Blade fan moves a high volume of air with less air-cutting noise.' },
    ],
    source: rac,
  },
  {
    id: 'yoshi', name: 'Yoshi', kind: 'Inverter split',
    line: 'Five stars, every one of them.',
    intro: 'Hitachi’s most efficient white splits: four models, all rated 5 stars with an ISEER of 5.6. A silver band runs across the front.',
    best: 'Rooms you cool for many hours a day',
    highlights: [
      { title: '5.6 ISEER', body: 'The highest rating in this range, so it uses the least power for the cooling it gives.' },
      { title: 'Hybrid Convertible', body: 'Automatic control for ease, manual control when you want it.' }, octa, eev,
    ],
    source: rac,
  },
  {
    id: 'izen', name: 'iZen', kanji: '怡然', kind: 'Inverter split',
    line: 'One line of gold. And it can heat, too.',
    intro: 'White inverters with a soft gold band, from 1 to 1.8 tons. Two of the six are Hot & Cold: they warm the room in winter as well.',
    best: 'Bedrooms, and homes with cold winters',
    highlights: [
      { title: 'Hot & Cold models', body: 'The 3-star and 4-star Hot & Cold models give up to 5,450 W of heating and work from −15 °C to 54 °C outside.' },
      { title: 'Xpandable+', body: 'Extra capacity when the room fills up or the weather turns.', note: 'xpandable' }, octa, eev,
    ],
    source: rac,
  },
  {
    id: 'shizen', name: 'Shizen', kind: 'Inverter split',
    line: 'Summer and winter, one machine.',
    intro: 'A 3-star hot and cold inverter: 6.4 kW of cooling and 7 kW of heating, with a thin gold line along the front.',
    best: 'Large rooms that need heating as well',
    highlights: [
      { title: 'Heats as well as cools', body: 'Works in outdoor temperatures from −15 °C to 52 °C.' },
      { title: 'iceClean', body: 'Freezes and melts frost on its own coil to rinse the dust away.', note: 'airflow' }, octa, eev,
    ],
    source: rac,
  },
  {
    id: 'senpai', name: 'Senpai', kanji: '先輩', kind: 'Fixed-speed split',
    line: 'The straightforward one.',
    intro: 'A fixed-speed split with wide air delivery and nothing extra to learn. It costs more to run than an inverter, so it suits rooms you cool now and then.',
    best: 'Guest rooms and occasional use',
    highlights: [
      { title: 'Four-way swing', body: 'Horizontal and vertical louvres send air in every direction, so no corner is skipped.' },
      { title: 'One Touch Super Silent', body: 'A single button drops the fan to its quietest setting for the night.' },
      { title: 'Works up to 52 °C', body: 'A tropical design rated for the hottest weeks of the year.' },
      { title: 'All-copper tubing', body: '100% inner-grooved copper tubes with SuperSlit fins for steady heat transfer.' },
    ],
    source: rac,
  },
  {
    id: 'shizuka', name: 'Shizuka', kanji: '静か', kind: 'Window',
    line: 'A window AC with an inverter inside.',
    intro: 'No outdoor unit to place, and an inverter compressor to keep the bill down. Choose 3 stars or 5 stars, both 5 kW.',
    best: 'Flats with no place for an outdoor unit',
    highlights: [
      { title: 'Inverter compressor', body: 'It changes speed to match the room instead of switching on and off.' },
      { title: 'Stabiliser-free', body: 'Listed for stabiliser-free operation.' },
      { title: 'Auto restart', body: 'Cooling comes back by itself after a power cut.' },
      { title: 'Ten years on the compressor', body: 'And five years on the controller (PCB).' },
    ],
    source: rac,
  },
  {
    id: 'kaze-plus', name: 'Kaze Plus', kanji: '風', kind: 'Window',
    line: 'One box. One window. Done.',
    intro: 'A 3-star window AC for homes without space for an outdoor unit. Everything sits in a single case that slides into the frame.',
    best: 'Rented homes and rooms with no balcony',
    highlights: [
      { title: 'Single-unit install', body: 'No outdoor unit and no pipe run between the two.' },
      { title: 'Comes back by itself', body: 'Auto restart resumes cooling after a power cut.' },
      { title: 'Tells you about the filter', body: 'The filter clean indicator lights up when it is time for a rinse.' },
      { title: 'R32 refrigerant', body: 'The same refrigerant used across the Hitachi split range.' },
    ],
    source: rac,
  },
  {
    id: 'cassette-inverter', name: 'Cassette Inverter', kind: 'Cassette',
    line: 'Cooling that lives in the ceiling.',
    intro: 'Eight inverter cassettes from 1.5 to 4 tons. Only the 950 mm panel shows; the rest disappears above the false ceiling.',
    best: 'Shops, cafés, offices and large living rooms',
    highlights: [
      { title: 'Seven-way airflow', body: 'Air leaves on every side of the panel, so it suits rooms with no obvious wall.' },
      { title: 'Expandable capacity', body: 'Output rises in harsh weather to reach the set temperature sooner.' },
      { title: 'Remote with night glow', body: 'Buttons glow in the dark, set in 0.5 °C steps and work from up to 11 m away.' },
      { title: '71 quality tests', body: 'The number of tests can vary from model to model.' },
    ],
    source: cass,
  },
  {
    id: 'cassette-1way', name: '1-Way Cassette', kind: 'Cassette',
    line: 'One slim line in the ceiling.',
    intro: 'A ceiling AC that blows one way, for rooms where a square cassette looks too big. The body is only 132 mm high.',
    best: 'Living rooms, bedrooms and corridors with a false ceiling',
    highlights: [
      { title: '132 mm body', body: 'Slim enough for a shallow false ceiling.' },
      { title: 'Four-way swing', body: 'The louvre moves up, down, left and right, so one outlet reaches the whole room.' },
      { title: 'Xpandable+', body: 'Up to 7.2 kW from the 2 ton model when the room needs it.', note: 'xpandable' },
      { title: 'Soft Dry', body: 'The fan dries the coil after you switch off, to keep damp and smells away.' },
    ],
    source: cass,
  },
  {
    id: 'cassette-fixed', name: 'Fixed-speed Cassette', kind: 'Cassette',
    line: 'The simple ceiling cassette.',
    intro: 'The same 950 mm panel as the inverter cassettes, with a fixed-speed compressor. It costs more to run, so it suits spaces used now and then.',
    best: 'Halls, shops and offices with short hours',
    highlights: [
      { title: 'Works up to 52 °C', body: 'Tropical design for the hottest weeks of the year.' },
      { title: 'Seven-way airflow', body: 'Air leaves all round the panel.' },
      { title: 'Auto restart', body: 'Picks up again after a power cut.' },
      { title: 'Energy saver mode', body: 'Lowers consumption when full cooling is not needed.' },
    ],
    source: cass,
  },
];
export const familyById = (id: string) => families.find(f => f.id === id);
export const modelsOf = (id: FamilyId) => models.filter(m => m.family === id);

export const featureInfo: Record<Feature, { label: string; short: string; body: string }> = {
  iceclean: { label: 'iceClean', short: 'Freezes and rinses its own coil', body: 'Frost forms on the indoor coil, then melts and carries dust, mould and bacteria down the drain.' },
  wifi: { label: 'Wi-Fi built in', short: 'Works with the airCloud app', body: 'Control, schedule and share your AC from a phone without buying an adapter.' },
  hybrid: { label: 'Hybrid Convertible', short: 'Automatic or manual capacity', body: 'The AC sets its own capacity, or you pick a level on the remote, from 65% to 110%.' },
  hotcold: { label: 'Hot & Cold', short: 'Heats in winter', body: 'A heat pump: it warms the room in winter as well as cooling it in summer.' },
  duallouver: { label: 'Dual louver', short: 'Two louvres for the air', body: 'A second louvre improves how evenly the air spreads.' },
  eev: { label: 'EEV Precision Cool', short: 'Fine refrigerant control', body: 'An electronic valve adjusts the refrigerant flow to the exact need.' },
  nano: { label: 'NanoTech Ultra Coating', short: 'Protects the coil', body: 'An anti-corrosive coating on the coil.' },
  mymode: { label: 'My Mode', short: 'Your settings, one button', body: 'Listed in the catalogue for Sumo.' },
  autofan: { label: 'Auto fan speed', short: 'Fan adapts by itself', body: 'The fan speed changes to suit the room.' },
  swing4: { label: '4-way swing', short: 'Air up, down, left and right', body: 'Motorised louvres move in both directions to even out the room.' },
  xpandable: { label: 'Xpandable', short: 'Extra capacity on demand', body: 'The compressor speeds up when the room fills or the weather turns, then eases back.' },
  longthrow: { label: 'Long air throw', short: 'Reaches the far wall', body: '10, 18 or 24 metres depending on the width of the unit.' },
  display: { label: 'Temperature display', short: 'Set temperature on the unit', body: 'A display behind the front panel shows the set temperature.' },
  softdry: { label: 'Soft Dry', short: 'Dries the coil against odour', body: 'The coil is dried automatically so damp, dust and pollen do not sit on it and smell.' },
  silent: { label: 'Wave Blade fan', short: 'Less fan noise', body: 'A blade shape that moves a lot of air with less air-cutting noise.' },
  octa: { label: 'Octa Sensor', short: 'Eight sensors at work', body: 'Temperature, humidity, occupancy and system health, read together.' },
  tropical: { label: 'Tropical design', short: 'Made for extreme heat', body: 'Rated to keep cooling at 52 °C or 54 °C outside, depending on the model.' },
  copper: { label: 'Copper tubes', short: '100% inner-grooved copper', body: 'Grooves inside the tube give the refrigerant more surface to work against.' },
  filterclean: { label: 'Filter indicator', short: 'Tells you when to clean', body: 'A light on the unit comes on when the filter needs washing.' },
  superfine: { label: 'SuperFine mesh filter', short: 'Anti-bacterial filter', body: 'A fine, anti-bacterial mesh that lifts out for washing.' },
  backlight: { label: 'Backlit remote', short: 'Readable in the dark', body: 'No hunting for the lamp at 2 am.' },
  powerful: { label: 'Powerful mode', short: 'Cool quickly', body: 'Full output for when you have just walked in.' },
  sleep: { label: 'Good Sleep mode', short: 'Adjusts overnight', body: 'A gentler profile for the hours you are asleep.' },
  timer: { label: 'On/off timer', short: 'Start or stop by the clock', body: 'Set the AC to start before you get home or stop before you wake.' },
  stabfree: { label: 'Stabiliser-free', short: 'No separate stabiliser', body: 'Listed for stabiliser-free operation, so there is no extra box on the wall.' },
  hydrophilic: { label: 'Hydrophilic fins', short: 'Water runs off the coil', body: 'Coated indoor fins shed condensation instead of holding it.' },
  eco: { label: 'Eco mode', short: 'Uses less power', body: 'A mode that lowers consumption when full cooling is not needed.' },
  supersilent: { label: 'Super Silent', short: 'One-touch quiet', body: 'One button for the lowest fan noise.' },
  restart: { label: 'Auto restart', short: 'Resumes after a power cut', body: 'Cooling resumes by itself when the supply returns.' },
  dry: { label: 'Dry mode', short: 'Removes humidity', body: 'Takes moisture out of the air on muggy days.' },
};

/** Published air throw by indoor-unit width (mm). */
export const airThrow: Record<number, number> = { 780: 10, 950: 18, 1050: 24 };
export const throwOf = (m: Model) => (m.features.includes('longthrow') ? (m.dims ? airThrow[m.dims[0]] : undefined) : undefined);

export const isWindow = (m: Model) => m.family === 'shizuka' || m.family === 'kaze-plus';
export const isCassette = (m: Model) => m.family.startsWith('cassette');
