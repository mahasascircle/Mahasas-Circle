const DAY_MS = 86400000;
const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export const PHASES = [
  {
    key: 'new', name: 'New Moon', symbol: '●',
    invitation: 'Begin quietly. Name what you are ready to call toward you.',
    guidance: 'The dark moon is a soft reset: a good time to listen inward before choosing a direction.',
    goodFor: ['Setting intentions', 'Rest and restoration', 'Journaling honestly', 'Planting quiet seeds'],
    practice: 'Write one intention in a single sentence, then choose one small action that can begin without being witnessed.'
  },
  {
    key: 'waxing-crescent', name: 'Waxing Crescent', symbol: '☽',
    invitation: 'Give the first spark a little shelter and let one intention take root.',
    guidance: 'The first light favors beginnings that are gentle, practical, and protected from too much noise.',
    goodFor: ['Starting a project', 'Learning something new', 'Making a simple plan', 'Building supportive habits'],
    practice: 'Give your intention a first shape: gather one resource, make one appointment, or take one brave first step.'
  },
  {
    key: 'first-quarter', name: 'First Quarter', symbol: '◐',
    invitation: 'Choose the next honest step, even if the whole path is not visible yet.',
    guidance: 'This turning point brings movement. It is useful for decisions, boundaries, and choosing what deserves your energy.',
    goodFor: ['Taking decisive action', 'Setting boundaries', 'Solving obstacles', 'Choosing your next step'],
    practice: 'Name the choice in front of you, then do the clearest useful thing within your control today.'
  },
  {
    key: 'waxing-gibbous', name: 'Waxing Gibbous', symbol: '◕',
    invitation: 'Refine what is growing. Small adjustments can protect meaningful momentum.',
    guidance: 'The light is building toward fullness, making this a strong phase for editing, preparation, and careful refinement.',
    goodFor: ['Reviewing progress', 'Editing and improving', 'Preparing for visibility', 'Troubleshooting gently'],
    practice: 'Look at what is almost ready and make one thoughtful adjustment that helps it become more whole.'
  },
  {
    key: 'full', name: 'Full Moon', symbol: '○',
    invitation: 'Notice what is illuminated, celebrate what has grown, and release what is complete.',
    guidance: 'The full moon is a bright mirror for celebration, truth, gratitude, and intentional release.',
    goodFor: ['Celebrating growth', 'Sharing your work', 'Gratitude rituals', 'Releasing what is complete'],
    practice: 'List three things that have grown, then name one burden, habit, or expectation you are ready to set down.'
  },
  {
    key: 'waning-gibbous', name: 'Waning Gibbous', symbol: '◕',
    invitation: 'Share the wisdom you have gathered and let gratitude shape the next cycle.',
    guidance: 'As the light begins to soften, this phase supports integration, teaching, and passing along what you have learned.',
    goodFor: ['Sharing wisdom', 'Teaching or mentoring', 'Giving thanks', 'Integrating lessons'],
    practice: 'Write down the lesson you do not want to lose, and consider who might be helped by hearing it.'
  },
  {
    key: 'last-quarter', name: 'Last Quarter', symbol: '◑',
    invitation: 'Clear a little space. Boundaries and release can be acts of care.',
    guidance: 'The last quarter is a threshold for clearing, forgiveness, and making room for what is more aligned.',
    goodFor: ['Decluttering', 'Closing loose ends', 'Forgiving and releasing', 'Protecting your energy'],
    practice: 'Choose one thing to finish, remove, or forgive so the next cycle does not have to carry it forward.'
  },
  {
    key: 'waning-crescent', name: 'Waning Crescent', symbol: '☾',
    invitation: 'Rest near the threshold. The quiet before beginning is part of the work.',
    guidance: 'The final sliver of light is for restoration, dreamwork, and listening for what wants to begin next.',
    goodFor: ['Deep rest', 'Dream journaling', 'Quiet reflection', 'Preparing for a reset'],
    practice: 'Let one evening be deliberately unproductive. Notice what your mind offers when it is no longer being pushed.'
  }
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

