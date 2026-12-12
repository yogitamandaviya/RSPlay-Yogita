import { useRef, useState } from 'react'
import { sportCards, sportEvents, sportsTitleIcon, sportTabs } from '../../data/sports'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import SectionTitle from '../common/SectionTitle'
import Slider from '../common/Slider'
import EventList from './EventList'
import SportCard from './SportCard'
import SportTabs from './SportTabs'

// Same slick settings as the reference: autoplay every 3s, one card per step.
// The arrows live in the section title, so slick's own arrows are off.
const sliderSettings = {
  slidesToScroll: 1,
  arrows: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 3000,
}

// Cards visible at once: 6, then 4 up to 767px and 3 up to 480px (like the reference).
// Passed as slidesToShow instead of slick's `responsive` option: react-slick 0.31 only applies
// `responsive` when the window is resized, not for the width the page is opened at.
function useSlidesToShow() {
  const upTo767 = useMediaQuery('(max-width: 767px)')
  const upTo480 = useMediaQuery('(max-width: 480px)')
  if (upTo480) return 3
  return upTo767 ? 4 : 6
}

// Home "SPORTS" section: title with arrows, sport cards carousel, sport tabs and the event list.
function SportsSection() {
  const [activeTab, setActiveTab] = useState(sportTabs[0].id)
  const sliderRef = useRef(null)
  const slidesToShow = useSlidesToShow()
  // When every card fits, slick does not scroll, and the reference shows the arrows disabled
  const canScroll = sportCards.length > slidesToShow

  return (
    <>
      <SectionTitle
        icon={sportsTitleIcon}
        iconAlt="sports"
        title="SPORTS"
        className="mb-px max-md:-mb-px"
        prevDisabled={!canScroll}
        nextDisabled={!canScroll}
        onPrev={() => sliderRef.current?.slickPrev()}
        onNext={() => sliderRef.current?.slickNext()}
      />

      <div>
        <div className="relative w-full overflow-hidden [&_.slick-slide]:p-1">
          <Slider ref={sliderRef} {...sliderSettings} slidesToShow={slidesToShow}>
            {sportCards.map((sport) => (
              <SportCard key={sport.id} sport={sport} />
            ))}
          </Slider>
        </div>
      </div>

      <SportTabs tabs={sportTabs} activeTab={activeTab} onSelect={setActiveTab} />
      <EventList events={sportEvents[activeTab]} />
    </>
  )
}

export default SportsSection
