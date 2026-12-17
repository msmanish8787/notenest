export const PASTEL_COLORS = [
  { name: 'Soft Red', hex: '#ffbab3' },
  { name: 'Pastel Yellow', hex: '#fff2b3' },
  { name: 'Light Purple', hex: '#feb3ff' },
  { name: 'Pastel Green', hex: '#ddffb3' },
  { name: 'Periwinkle Blue', hex: '#b3b8ff' },
  { name: 'Pastel Orange', hex: '#ffdbb3' },
  { name: 'Sky Blue', hex: '#b3fffe' },
];

export function formatDateDDMMYYYY(dateInput = new Date()) {
  if (typeof dateInput === 'string') {
    const ddmmyyyyMatch = dateInput.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (ddmmyyyyMatch) return dateInput;

    const yyyymmddMatch = dateInput.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (yyyymmddMatch) {
      const [, year, month, day] = yyyymmddMatch;
      return `${day}/${month}/${year}`;
    }
  }

  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return '16/12/2026';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: 'My First Red Note',
    content:
      'Today I am building NoteNest.\nMy first React project.\nLearning backend development.',
    tags: ['Personal'],
    color: '#ffbab3',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-2',
    title: 'yellow Live Test',
    content: 'Checking live updates.',
    tags: ['Personal'],
    color: '#fff2b3',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-3',
    title: 'Light purple Markdown Test',
    content: '# My First Note\n\n**This is bold text.**\n\n- First point\n- Second point',
    tags: ['Personal'],
    color: '#feb3ff',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-4',
    title: 'My Study Note Green',
    content: 'Today I am learning the NoteNest project.',
    tags: ['Study'],
    color: '#ddffb3',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-5',
    title: 'Darkblue Test Pop-up',
    content: 'Testing my new NoteNest form',
    tags: ['Study'],
    color: '#b3b8ff',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-6',
    title: 'Orange Markdown Test',
    content: '# My Heading\n\n- First item\n- Second item',
    tags: ['Personal'],
    color: '#ffdbb3',
    date: '16/12/2026',
    pinned: false,
  },
  {
    id: 'note-7',
    title: 'sky blue Note Test',
    content:
      'Today I am learning how to create colourful notes in NoteNest. I can choose different colours for my notes.',
    tags: ['Study'],
    color: '#b3fffe',
    date: '16/12/2026',
    pinned: false,
  },
];
