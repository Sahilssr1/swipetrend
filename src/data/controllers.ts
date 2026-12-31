import type { StaticImageData } from 'next/image';
import pro from '@/media/ctl-aircloud-pro.webp';
import ex from '@/media/ctl-station-ex.webp';
import ez from '@/media/ctl-station-ez.webp';
import mini from '@/media/ctl-station-mini.webp';
import colour from '@/media/ctl-advanced-colour.webp';
import eco from '@/media/ctl-eco-compact.webp';
import wired from '@/media/ctl-wired.webp';
import awr from '@/media/ctl-remote-advanced.webp';
import lh7 from '@/media/ctl-remote.webp';
/** Controllers, from pages 89 to 102 of Hitachi India's air365 Max VRF catalogue. */
export interface Controller { id: string; name: string; code: string; img: StaticImageData; line: string; points: string[]; v: string[] }
export const centralCols = ['Best for', 'Indoor units, up to', 'Outdoor units, up to', 'Remote control groups', 'How you use it', 'Size, W × H', 'Power use, at most', 'Weekly schedule', 'Fault history'];
export const central: Controller[] = [
  { id: 'aircloud-pro', name: 'airCloud Pro', code: 'HC-IoTGW', img: pro, line: 'Run the building from your phone.', points: ['Works from a phone app or a web browser, for one site or many.', 'Shows faults and their history, and reminds you about filters.', 'Connects by network cable, or by 4G with an optional module.'], v: ['Small to large buildings', '80 per gateway', '16 per gateway', '64 per gateway', 'Web and phone', '138 × 200 mm', '10 W', 'Yes, 16 settings a day', 'Unlimited'] },
  { id: 'station-ex', name: 'Central Station EX', code: 'PSC-A128EX3', img: ex, line: 'One screen for a large building.', points: ['A 12.1-inch colour touchscreen, also usable from a PC.', 'Optional software (PSC-AS01EXC) works out each tenant’s share of the power used.', 'Set yearly, summer and winter schedules.'], v: ['Large buildings', '2,560 with 15 adapters', '1,024 with 15 adapters', '2,560 with 15 adapters', 'Touchscreen and web', '372 × 227.2 mm', '50 W', 'Yes, 16 settings a day', '10,000 records'] },
  { id: 'station-ez', name: 'Central Station EZ', code: 'PSC-A64GT', img: ez, line: 'For mid-size buildings.', points: ['An 8.5-inch colour touchscreen.', 'Weekly schedule and running-hours log.', 'Lock the remote controls from one place.'], v: ['Medium buildings', '160', '64', '64', 'Touchscreen', '250 × 170 mm', '30 W', 'Yes, 10 settings a day', '100 records'] },
  { id: 'station-mini', name: 'Central Station mini', code: 'PSC-A32MN', img: mini, line: 'Fits a small wall.', points: ['A 5-inch colour touchscreen.', 'Weekly schedule and running-hours log.', 'Shows the air temperature at each unit.'], v: ['Small buildings', '160', '64', '32', 'Touchscreen', '140 × 120 mm', '20 W', 'Yes, 10 settings a day', '100 records'] },
];
export const roomCols = ['Type', 'Indoor units, up to', 'Screen', 'Size, W × H × D', 'Temperature step', 'Weekly schedule', 'Phone set-up with airCloud Tap'];
export const room: Controller[] = [
  { id: 'advanced-colour', name: 'Advanced colour controller', code: 'PC-ARFG1-A', img: colour, line: 'The full set of controls, in colour.', points: ['Won iF and Red Dot design awards in 2021.', 'Runs FrostWash and the comfort settings on units that have them.'], v: ['Wired, on the wall', '16', 'Colour LCD with backlight', '120 × 120 × 16.5 mm', '0.5 °C', 'Yes', 'Yes'] },
  { id: 'eco-compact', name: 'Eco-Compact controller', code: 'PC-ARC-A', img: eco, line: 'Small, clear and easy.', points: ['Has a built-in receiver, so selected wireless remotes work with it too.', 'Sleep mode timer.'], v: ['Wired, on the wall', '16', 'LCD with backlight', '90 × 90 × 15.5 mm', '0.5 °C', 'Yes', 'Yes'] },
  { id: 'wired', name: 'Wired controller', code: 'HCWA10NEGQ', img: wired, line: 'An 88 mm square for offices.', points: ['Suits rooms the same people use every day.', 'Lock the whole keypad.'], v: ['Wired, on the wall', '16', 'LCD with backlight', '88 × 88 × 15.5 mm', '0.5 °C', 'Yes', 'No'] },
  { id: 'remote-advanced', name: 'Advanced remote', code: 'PC-AWR', img: awr, line: 'The handheld with finer steps.', points: ['Shows °C or °F.', 'On/off timer.'], v: ['Wireless, handheld', 'Not listed', 'LCD', '55 × 140 × 16.8 mm', '0.5 °C', 'No', 'No'] },
  { id: 'remote', name: 'Wireless remote', code: 'PC-LH7QE2', img: lh7, line: 'The simple choice for guests.', points: ['The main controls and nothing else.', 'On/off timer.'], v: ['Wireless, handheld', 'Not listed', 'LCD', '52 × 140 × 19.3 mm', '1 °C', 'No', 'No'] },
];
