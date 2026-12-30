import raw from './models.json';

export type Feature =
  | 'iceclean' | 'wifi' | 'swing4' | 'xpandable' | 'longthrow' | 'display' | 'softdry' | 'silent' | 'octa' | 'tropical'
  | 'copper' | 'filterclean' | 'superfine' | 'backlight' | 'powerful' | 'sleep' | 'timer' | 'stabfree' | 'hydrophilic'
  | 'eco' | 'supersilent' | 'restart' | 'dry';
export type FamilyId = 'signature' | 'toushi-plus' | 'senpai' | 'kaze-plus' | 'cassette-inverter';
export type Finish = 'grey' | 'silver' | 'marble';

export interface Model {
  id: string; family: FamilyId; name: string; code: string; finish: Finish | null; stars: number;
  /** Nominal size class read from the model number. */
  tons: number; btu: number; watts: number; maxWatts: number | null; iseer: number; kwh: number; cfm: number; db: number;
  inputW: number; amps: number; compressor: string; refrigerant: string; dims: number[]; odu: number[] | null;
  warranty: { compressor?: string; pcb?: string; machine?: string };
  features: Feature[]; specs: [string, [string, string, string][]][];
}
export const models = raw as unknown as Model[];
export const modelById = (id: string) => models.find(m => m.id === id);

export interface Family {
  id: FamilyId; name: string; kanji?: string; kind: 'Inverter split' | 'Fixed-speed split' | 'Window' | 'Cassette';
  line: string; intro: string; best: string; highlights: { title: string; body: string; note?: 'airflow' | 'throw' | 'heat' | 'xpandable' | 'eev' }[];
  source: string;
}
const src = 'https://www.hitachiaircon.com/in/ranges';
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
    source: `${src}/inverter-split-acs/signature-series`,
  },
  {
    id: 'toushi-plus', name: 'Toushi+', kind: 'Inverter split',
    line: 'More people in the room? It notices.',
    intro: 'The widest choice in the range: eleven inverter models from 1 to 1.8 tons. Xpandable+ raises the compressor speed when the room fills up and eases off when it empties.',
    best: 'Family rooms, and anyone choosing on running cost',
    highlights: [
      { title: 'Xpandable+', body: 'Capacity steps up with the load and the weather, then settles back down.', note: 'xpandable' },
      { title: 'Reaches the far wall', body: 'Air travels up to 24 m from the widest chassis, with four-way swing to spread it.', note: 'throw' },
      { title: 'Built for peak summer', body: 'Designed to keep working in outdoor temperatures of up to 54 °C.', note: 'heat' },
      { title: 'Quieter blades', body: 'The Wave Blade fan moves a high volume of air with less air-cutting noise.' },
    ],
    source: `${src}/inverter-split-acs/toushiplus`,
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
    source: `${src}/fixed-speed-split-acs/senpai`,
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
    source: `${src}/window-acs/kaze-plus-one`,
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
    source: `${src}/cassette-ac/inverter-series`,
  },
];
export const familyById = (id: string) => families.find(f => f.id === id);
export const modelsOf = (id: FamilyId) => models.filter(m => m.family === id);

export const featureInfo: Record<Feature, { label: string; short: string; body: string }> = {
  iceclean: { label: 'iceClean', short: 'Freezes and rinses its own coil', body: 'Frost forms on the indoor coil, then melts and carries dust, mould and bacteria down the drain.' },
  wifi: { label: 'Wi-Fi built in', short: 'Works with the airCloud app', body: 'Control, schedule and share your AC from a phone without buying an adapter.' },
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
export const throwOf = (m: Model) => (m.features.includes('longthrow') ? airThrow[m.dims[0]] : undefined);
