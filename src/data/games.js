const POPULAR_PATH = '/images/popular'

export const popularTitleIcon = `${POPULAR_PATH}/populargame-icon.svg`

// "POPULAR GAMES" strip, same games and order as the reference
export const popularGames = [18, 17, 15, 14, 13, 1, 3, 6, 7, 12].map((n) => ({
  id: `game-${n}`,
  image: `${POPULAR_PATH}/${n}.webp`,
  alt: 'popular game',
}))

// Game provider logos shown in the "Partners" box
export const partners = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  id: `partner-${n}`,
  image: `/images/partners/partner${n}.png`,
  alt: 'Evolution',
}))
