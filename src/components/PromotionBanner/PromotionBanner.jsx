import { promotions } from '../../data/banners'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import Slider from '../common/Slider'

// Same slick settings as the reference: one card per step, autoplay every 5s with a 300ms slide, no arrows or dots.
const sliderSettings = {
  slidesToScroll: 1,
  arrows: false,
  dots: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 300,
}

// Home promotion banners: 3 bonus cards side by side, 2 at 768px and below.
// onSelect is a hook for opening the offer (login modal on the reference, not built yet).
function PromotionBanner({ slides = promotions, onSelect }) {
  // Passed as slidesToShow: react-slick 0.31 ignores `responsive` for the width the page opens at
  const slidesToShow = useMediaQuery('(max-width: 768px)') ? 2 : 3

  return (
    <div className="relative mt-2.5">
      <Slider {...sliderSettings} slidesToShow={slidesToShow}>
        {slides.map((promo) => (
          <div key={promo.id} className="px-[3px] text-center cursor-pointer" onClick={() => onSelect?.(promo)}>
            <img className="w-full rounded-[5px]" src={promo.image} alt={promo.alt} />
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default PromotionBanner
