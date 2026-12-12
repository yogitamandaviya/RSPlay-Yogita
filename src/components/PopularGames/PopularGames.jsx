import { useEffect, useRef, useState } from 'react'
import { popularGames, popularTitleIcon } from '../../data/games'
import SectionTitle from '../common/SectionTitle'

// Home "POPULAR GAMES" strip: a row of game covers (160px, 130px up to 469px, 100px up to 414px).
// The title arrows scroll the row by one cover; each arrow greys out at its end of the row.
// onSelect is a hook for opening a game (login modal on the reference, not built yet).
function PopularGames({ games = popularGames, onSelect }) {
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ atStart: true, atEnd: false })

  // Track whether the row can scroll further either way (on scroll, and when its size changes)
  useEffect(() => {
    const row = rowRef.current
    const update = () =>
      setEdges({
        atStart: row.scrollLeft <= 0,
        atEnd: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1,
      })
    const observer = new ResizeObserver(update)
    observer.observe(row)
    row.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      row.removeEventListener('scroll', update)
    }
  }, [])

  // Scroll by one cover plus the 10px gap
  const scrollByCover = (direction) => {
    const row = rowRef.current
    const step = row.firstElementChild.offsetWidth + parseFloat(getComputedStyle(row).columnGap)
    row.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <>
      <SectionTitle
        icon={popularTitleIcon}
        iconAlt="popular"
        title="POPULAR GAMES"
        className="mb-[7px] max-md:mb-1"
        prevDisabled={edges.atStart}
        nextDisabled={edges.atEnd}
        onPrev={() => scrollByCover(-1)}
        onNext={() => scrollByCover(1)}
      />

      <div ref={rowRef} className="flex gap-2.5 overflow-hidden">
        {games.map((game) => (
          <div key={game.id} className="flex shrink-0 cursor-pointer" onClick={() => onSelect?.(game)}>
            <img
              className="w-40 h-auto rounded-[10px] max-[470px]:w-[130px] max-[415px]:w-25"
              src={game.image}
              alt={game.alt}
            />
          </div>
        ))}
      </div>
    </>
  )
}

export default PopularGames
