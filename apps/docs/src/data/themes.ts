import all from '@sweepframe/tokens/themes.json';

export interface Theme {
  slug: string;
  name: string;
  /** Where the palette comes from, in plain words. */
  source: string;
  /** What sets it apart from the others. */
  character: string;
  colors: Record<string, string>;
}

const notes: Omit<Theme, 'colors'>[] = [
  {
    slug: 'relics',
    name: 'Relics',
    source:
      'The default. The orange and lilac consoles of the late 1980s and 1990s television series, as most people picture them.',
    character: 'Warm orange leads, with lilac and peach beside it and periwinkle as the accent.',
  },
  {
    slug: 'haven',
    name: 'Haven',
    source:
      'The amber of the first feature film made with that crew (1994), joined with the sage, steel blue and salmon of the series pilot.',
    character: 'Amber with a yellow-green second color, the only theme with one.',
  },
  {
    slug: 'all-good-things',
    name: 'All Good Things',
    source: 'The displays of the series finale (1994), lit and printed for its future timeline.',
    character: 'Soft gold and periwinkle, gentler than Relics, with a warm stone tertiary.',
  },
  {
    slug: 'emissary',
    name: 'Emissary',
    source:
      'The starship consoles of the next two series in the mid-1990s: bright yellow and sky blue panels.',
    character: 'The coolest of the warm themes: yellow leads, sky blue follows, pink accents.',
  },
  {
    slug: 'tapestry',
    name: 'Tapestry',
    source: 'The redesigned starship of the 1996 feature film, with peach, lavender and gold.',
    character: 'Peach leads, with lavender and blue sharing the rest; a dusty rose for decoration.',
  },
  {
    slug: 'qpid',
    name: 'Qpid',
    source: 'The animated series of the 2020s, which put the panels on a deep navy background.',
    character: 'The only theme on navy rather than black, with orange and gold.',
  },
  {
    slug: 'bynar',
    name: 'Bynar',
    source: 'Not one production: the Relics family pushed to the highest contrast.',
    character: 'Every text pair reaches 7:1, the WCAG AAA level. Pick it for low vision or glare.',
  },
];

export const themes: Theme[] = notes.map((note) => ({
  ...note,
  colors: (all as Record<string, Record<string, string>>)[note.slug],
}));

export const roles = ['primary', 'secondary', 'tertiary', 'accent', 'neutral', 'muted'];
