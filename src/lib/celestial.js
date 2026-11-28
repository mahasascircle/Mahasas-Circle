const DAY_MS = 86400000;
const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

const PHASES = [
  { key: 'new', name: 'New Moon', symbol: '●', invitation: 'Begin quietly. Name what you are ready to call toward you.' },
  { key: 'waxing-crescent', name: 'Waxing Crescent', symbol: '☽', invitation: 'Give the first spark a little shelter and let one intention take root.' },
  { key: 'first-quarter', name: 'First Quarter', symbol: '◐', invitation: 'Choose the next honest step, even if the whole path is not visible yet.' },
  { key: 'waxing-gibbous', name: 'Waxing Gibbous', symbol: '◕', invitation: 'Refine what is growing. Small adjustments can protect meaningful momentum.' },
  { key: 'full', name: 'Full Moon', symbol: '○', invitation: 'Notice what is illuminated, celebrate what has grown, and release what is complete.' },
  { key: 'waning-gibbous', name: 'Waning Gibbous', symbol: '◕', invitation: 'Share the wisdom you have gathered and let gratitude shape the next cycle.' },
  { key: 'last-quarter', name: 'Last Quarter', symbol: '◑', invitation: 'Clear a little space. Boundaries and release can be acts of care.' },
  { key: 'waning-crescent', name: 'Waning Crescent', symbol: '☾', invitation: 'Rest near the threshold. The quiet before beginning is part of the work.' }
];

export function getLunarPhase(date = new Date()) {
  const elapsedDays = (date.getTime() - KNOWN_NEW_MOON) / DAY_MS;
  const age = ((elapsedDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phaseIndex = Math.floor((age + SYNODIC_MONTH / 16) / (SYNODIC_MONTH / 8)) % 8;
  const phase = PHASES[phaseIndex];
  const illumination = Math.round((1 - Math.cos((2 * Math.PI * age) / SYNODIC_MONTH)) * 50);
  const daysUntilNew = (SYNODIC_MONTH - age) % SYNODIC_MONTH;

  return {
    ...phase,
    age,
    illumination,
    cycleDay: Math.floor(age) + 1,
    daysUntilNew,
    checkedAt: date.toISOString()
  };
}

export function getTimeOfDay(date = new Date()) {
  const hour = date.getHours() + date.getMinutes() / 60;
  if (hour < 6) return 'night';
  if (hour < 10) return 'dawn';
  if (hour < 17) return 'day';
  if (hour < 21) return 'dusk';
  return 'night';
}

export function formatMoonDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

