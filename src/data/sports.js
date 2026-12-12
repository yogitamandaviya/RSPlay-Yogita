const SPORTS_PATH = '/images/sports'

export const sportsTitleIcon = `${SPORTS_PATH}/sportsgame-icon.svg`

// Sport cards carousel
export const sportCards = [
  { id: 'cricket', label: 'Cricket', image: `${SPORTS_PATH}/cricket.png` },
  { id: 'soccer', label: 'Soccer', image: `${SPORTS_PATH}/soccer.png` },
  { id: 'tennis', label: 'Tennis', image: `${SPORTS_PATH}/tennis.png` },
  { id: 'horse', label: 'Horse', image: `${SPORTS_PATH}/horse.png` },
  { id: 'greyhound', label: 'GreyHound', image: `${SPORTS_PATH}/greyhound.png` },
  { id: 'kabaddi', label: 'Kabaddi', image: `${SPORTS_PATH}/kabaddi.png` },
]

// Sport tabs above the event list (icon = faded picture in the tab's right corner)
export const sportTabs = [
  { id: 'cricket', label: 'Cricket', icon: `${SPORTS_PATH}/cicon.png` },
  { id: 'soccer', label: 'Soccer', icon: `${SPORTS_PATH}/sicon.png` },
  { id: 'tennis', label: 'Tennis', icon: `${SPORTS_PATH}/ticon.png` },
  { id: 'horse', label: 'Horse Racing', icon: `${SPORTS_PATH}/hicon.png` },
  { id: 'greyhound', label: 'Greyhound', icon: `${SPORTS_PATH}/gicon.png` },
  { id: 'kabaddi', label: 'Kabaddi', icon: `${SPORTS_PATH}/kicon.png` },
]

export const marketIcons = {
  bm: { alt: 'BM Icon', src: `${SPORTS_PATH}/bm-icon1.svg` },
  fancy: { alt: 'Fancy Icon', src: `${SPORTS_PATH}/fancy-icon1.svg` },
  tv: { alt: 'TV Icon', src: `${SPORTS_PATH}/tv-icon1.svg` },
}

/*
 * Mock events per sport tab (the reference loads these from its live feed).
 * Display only: odds cells are empty placeholders and nothing can be bet on.
 */
export const sportEvents = {
  cricket: [
    { id: 'c1', name: 'WBBL', live: true, markets: ['bm'], suspended: true },
    { id: 'c2', name: 'Dolphins Cricket v Boland Cricket', live: true, markets: ['bm', 'fancy', 'tv'] },
    { id: 'c3', name: 'The Titans v Imperial Lions', live: true, markets: ['fancy', 'tv'] },
  ],
  soccer: [
    { id: 's1', name: 'Galatasaray v Rizespor', markets: ['tv'] },
    { id: 's2', name: 'Arminia Bielefeld v Dynamo Dresden', markets: ['tv'] },
    { id: 's3', name: 'Cottbus v VfL Osnabruck', markets: ['tv'] },
  ],
  tennis: [
    { id: 't1', name: 'Falei v Ele Pridankina', live: true, markets: ['bm', 'tv'] },
    { id: 't2', name: 'Villanueva v Saraiva Dos Santos', live: true, markets: ['bm', 'tv'] },
    { id: 't3', name: 'Fede Gomez v Luc Ratti', markets: ['bm', 'tv'] },
  ],
  horse: [],
  greyhound: [],
  kabaddi: [],
}
