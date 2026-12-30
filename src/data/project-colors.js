// Panel colour behind each project's screenshots, picked to suit its own site.
// All are light enough for near-black text.
const colors = {
  tomatoai: '#FFD8C2',
  snippetsx: '#F8E27C',
  awasdhara: '#BFD3F2',
  shockme: '#F3B9C0',
  icbrwellness: '#CFE8BE',
  getbeds: '#D9D2FF',
  gamersground: '#A9F2C6',
};

export const projectColor = (slug) => colors[slug] || '#F6E3CF';
