const ICON_PATH = '/images/header'

export const logoSrc = `${ICON_PATH}/logo.svg`

// Desktop header sports menu (same order, labels and alt text as the reference)
export const headerMenu = [
  { id: 'inplay', label: 'In-Play', alt: 'inplay', icon: `${ICON_PATH}/inplay-icon.png` },
  { id: 'wbbl', label: 'WBBL 2026', alt: 'winnericon', icon: `${ICON_PATH}/winner-icon.png` },
  { id: 'cricket', label: 'Cricket', alt: 'cricket', icon: `${ICON_PATH}/cricket-icon.png` },
  { id: 'team11', label: 'TEAM11', alt: 'TEAM11', icon: `${ICON_PATH}/sg11-icon.png` },
  { id: 'soccer', label: 'Soccer', alt: 'soccer', icon: `${ICON_PATH}/soccer-icon.png` },
  { id: 'tennis', label: 'Tennis', alt: 'tennis', icon: `${ICON_PATH}/tennis-icon.png` },
  { id: 'horse', label: 'Horse', alt: 'horse', icon: `${ICON_PATH}/horse-icon.png` },
  { id: 'greyhound', label: 'Greyhound', alt: 'greyhound', icon: `${ICON_PATH}/greyhound-icon.png` },
  { id: 'indianpoker', label: 'Indian Poker', alt: 'Indian Poker', icon: `${ICON_PATH}/indianpoker-icon.png` },
  { id: 'crashgame', label: 'Crash Game', alt: 'Crash Game', icon: `${ICON_PATH}/crashgame-icon.png` },
  { id: 'intcasino', label: 'Int. Casino', alt: 'Int. Casino', icon: `${ICON_PATH}/intcasino-icon.png` },
  { id: 'evolution', label: 'Evolution', alt: 'Evolution', icon: `${ICON_PATH}/mac88_evolution-icon.png` },
]

// Mobile strip below the header (<= 991px). "Sports" opens a sub-strip.
export const mobileMenu = [
  { id: 'wbbl', label: 'WBBL 2026', alt: 'winnericon', icon: `${ICON_PATH}/winner-icon.png` },
  { id: 'cricket', label: 'Cricket', alt: 'cricket', icon: `${ICON_PATH}/cricket-icon.png` },
  {
    id: 'sports',
    label: 'Sports',
    alt: 'soccer',
    icon: `${ICON_PATH}/sports-icon.png`,
    children: [
      { id: 'soccer', label: 'Soccer', alt: 'soccer', icon: `${ICON_PATH}/soccer-icon.png` },
      { id: 'tennis', label: 'Tennis', alt: 'tennis', icon: `${ICON_PATH}/tennis-icon.png` },
      { id: 'horse', label: 'Horse', alt: 'horse', icon: `${ICON_PATH}/horse-icon.png` },
      { id: 'greyhound', label: 'Greyhound', alt: 'greyhound', icon: `${ICON_PATH}/greyhound-icon.png` },
    ],
  },
  { id: 'indianpoker', label: 'Indian Poker', alt: 'Indian Poker', icon: `${ICON_PATH}/indianpoker-icon.png` },
  { id: 'crashgame', label: 'Crash Game', alt: 'Crash Game', icon: `${ICON_PATH}/crashgame-icon.png` },
  { id: 'intcasino', label: 'Int. Casino', alt: 'Int. Casino', icon: `${ICON_PATH}/intcasino-icon.png` },
  { id: 'evolution', label: 'Evolution', alt: 'Evolution', icon: `${ICON_PATH}/mac88_evolution-icon.png` },
]
