const SIDEBAR_ICONS = '/images/sidebar'
const HEADER_ICONS = '/images/header'

// Left sidebar links (same order, labels and alt text as the reference).
// `expandable` items show a caret and open a tree (Sports: sportsTree, Casino: casinoTree).
export const sidebarMenu = [
  { id: 'home', label: 'Home', alt: 'homeicon', icon: `${SIDEBAR_ICONS}/home-icon.png` },
  { id: 'inplay', label: 'In-Play', alt: 'homeicon', icon: `${HEADER_ICONS}/inplay-icon.png` },
  { id: 'wbbl', label: 'WBBL 2026', alt: 'homeicon', icon: `${HEADER_ICONS}/winner-icon.png` },
  { id: 'sports', label: 'Sports', alt: 'homeicon', icon: `${HEADER_ICONS}/sports-icon.png`, expandable: true },
  { id: 'team11', label: 'TEAM11', alt: 'TEAM11', icon: `${HEADER_ICONS}/sg11-icon.png` },
  { id: 'casino', label: 'Casino', alt: 'homeicon', icon: `${SIDEBAR_ICONS}/casino-icon.png`, expandable: true },
  { id: 'supports', label: 'Supports', alt: 'suport', icon: `${SIDEBAR_ICONS}/support-icon.png` },
  { id: 'faq', label: "FAQ's", alt: 'faq', icon: `${SIDEBAR_ICONS}/faq-icon.png` },
]

export const darkThemeIcon = `${SIDEBAR_ICONS}/darktheme-icon.png`

// Games listed under the sidebar "Casino" link
export const casinoTree = [
  { id: 'indianpoker', label: 'Indian Poker', icon: `${HEADER_ICONS}/indianpoker-icon.png` },
  { id: 'crashgame', label: 'Crash Game', icon: `${HEADER_ICONS}/crashgame-icon.png` },
  { id: 'intcasino', label: 'Int. Casino', icon: `${HEADER_ICONS}/intcasino-icon.png` },
  { id: 'evolution', label: 'Evolution', icon: `${HEADER_ICONS}/mac88_evolution-icon.png` },
]

// Mock sports tree (the reference loads it from its live feed): sport > competition > event.
const events = (...names) => names.map((label, i) => ({ id: `${label}-${i}`, label }))

export const sportsTree = [
  {
    id: 'cricket',
    label: 'Cricket',
    icon: `${HEADER_ICONS}/cricket-icon.png`,
    children: [
      { id: 'wbbl', label: 'WBBL', children: events('WBBL', 'Sydney Sixers W v Perth Scorchers W') },
      { id: 'odi', label: 'One Day Internationals', children: events('India v South Africa') },
      { id: 'one-day', label: 'One Day Matches', children: events('Nepal v UAE') },
      { id: 'bbl', label: 'BBL', children: events('BBL', 'Sydney Sixers v Perth Scorchers') },
      { id: 'ilt20', label: 'International League T20', children: events('Dubai Capitals v Gulf Giants') },
      { id: 'sa-4day', label: 'South Africa 4-Day Franchise Serie', children: events('Titans v Lions') },
    ],
  },
  {
    id: 'soccer',
    label: 'Soccer',
    icon: `${HEADER_ICONS}/soccer-icon.png`,
    children: [
      { id: 'laliga', label: 'Spanish La Liga', children: events('Real Madrid v Barcelona') },
      { id: 'ligue1', label: 'French Ligue 1', children: events('PSG v Marseille') },
      { id: 'seriea', label: 'Italian Serie A', children: events('Inter v AC Milan') },
      { id: 'bundesliga', label: 'German Bundesliga', children: events('Bayern Munich v Dortmund') },
      { id: 'bundesliga2', label: 'German Bundesliga 2', children: events('Hamburger SV v Schalke 04') },
      { id: 'eredivisie', label: 'Dutch Eredivisie', children: events('Ajax v PSV') },
      { id: 'epl', label: 'English Premier League', children: events('Arsenal v Chelsea') },
      { id: 'superliga', label: 'Danish Superliga', children: events('FC Copenhagen v Brondby') },
      { id: 'super-lig', label: 'Turkish Super League', children: events('Galatasaray v Fenerbahce') },
      { id: 'championship', label: 'English Sky Bet Championship', children: events('Leeds v Sunderland') },
      { id: 'primeira', label: 'Portuguese Primeira Liga', children: events('Benfica v Porto') },
      { id: 'segunda', label: 'Spanish Segunda Division', children: events('Malaga v Zaragoza') },
      { id: 'a-league', label: 'Australian A-League Men', children: events('Sydney FC v Melbourne Victory') },
    ],
  },
  {
    id: 'tennis',
    label: 'Tennis',
    icon: `${HEADER_ICONS}/tennis-icon.png`,
    children: [
      { id: 'temuco', label: 'Temuco Challenger 2026', children: events('Player A v Player B') },
      { id: 'angers', label: 'WTA Angers 2026', children: events('Player C v Player D') },
      { id: 'chisinau', label: 'Chisinau Challenger 2026', children: events('Player E v Player F') },
      { id: 'soma-bay', label: 'Soma Bay Challenger 2026', children: events('Player G v Player H') },
      { id: 'trnava', label: 'Trnava Challenger 2026', children: events('Player I v Player J') },
    ],
  },
  { id: 'horse', label: 'Horse', icon: `${HEADER_ICONS}/horse-icon.png` },
  { id: 'greyhound', label: 'Greyhound', icon: `${HEADER_ICONS}/greyhound-icon.png` },
]
