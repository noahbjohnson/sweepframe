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
      'This is the default theme. It uses the orange and lilac of the late 1980s and 1990s television consoles, the look most people picture first.',
    character: 'Warm orange leads, supported by lilac and peach, with periwinkle as the accent.',
  },
  {
    slug: 'haven',
    name: 'Haven',
    source:
      'Haven combines the amber of the 1994 feature film with the sage, steel blue and salmon seen in the series pilot.',
    character: 'It is the only theme with a yellow-green among its main colors.',
  },
  {
    slug: 'all-good-things',
    name: 'All Good Things',
    source:
      'These colors come from the displays of the 1994 series finale, as they appear in its future timeline.',
    character: 'Soft gold and periwinkle make it a gentler relative of Relics.',
  },
  {
    slug: 'emissary',
    name: 'Emissary',
    source:
      'Emissary follows the starship consoles of the two series that came next in the mid-1990s, with their bright yellow and sky blue panels.',
    character: 'Yellow leads and sky blue follows, which makes it the coolest of the warm themes.',
  },
  {
    slug: 'tapestry',
    name: 'Tapestry',
    source:
      'Tapestry is taken from the redesigned starship of the 1996 feature film, with its peach, lavender and gold.',
    character:
      'Peach leads, lavender and blue share the rest, and a dusty rose is used for decoration.',
  },
  {
    slug: 'qpid',
    name: 'Qpid',
    source:
      'Qpid comes from the animated series of the 2020s, which set its panels on a deep navy background.',
    character: 'It is the only theme on navy instead of black, with orange and gold on top.',
  },
  {
    slug: 'bynar',
    name: 'Bynar',
    source:
      'Bynar does not come from one production. It is the Relics family of colors pushed to the highest contrast.',
    character:
      'All of its text reaches 7:1, the WCAG AAA level, which makes it a good choice for low vision or a bright room.',
  },
];

export const themes: Theme[] = notes.map((note) => ({
  ...note,
  colors: (all as Record<string, Record<string, string>>)[note.slug],
}));

export const roles = ['primary', 'secondary', 'tertiary', 'accent', 'neutral', 'muted'];
