import { banners } from '../../data/banners'
import Slider from '../common/Slider'

// Same slick settings as the reference: one slide, dots, autoplay every 5s with a 300ms slide.
const sliderSettings = {
  dots: true,
  arrows: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 300,
}

// Home banner slider (react-slick) with the yellow Login pill on top.
// The dot buttons get slick-theme's font-size/line-height 0 back: the base form-control rule outranks the vendor layer.
// onLogin is a hook for the login modal (not built yet), shared with the header Login button.
function BannerSlider({ slides = banners, onLogin }) {
  return (
    <div className="relative ml-63 mt-[70px] pt-7 max-xl:mt-[99px] max-xl:pt-0 max-lg:m-0 [&_.slick-slide]:-mb-[7px] [&_.slick-dots]:bottom-3 [&_.slick-dots_button]:text-[0px] [&_.slick-dots_button]:leading-[0]">
      <Slider {...sliderSettings}>
        {slides.map((banner) => (
          // Responsive banner image: mobile artwork at 767px and below, desktop artwork above
          <div key={banner.id} className="relative">
            <picture>
              <source media="(max-width: 767px)" srcSet={banner.mobile} />
              <img className="block w-full h-auto" src={banner.desktop} alt={banner.alt} />
            </picture>
          </div>
        ))}
      </Slider>

      {/* Yellow Login pill over the banners; position and size follow the reference's breakpoints */}
      <button
        type="button"
        className="absolute flex justify-center items-center w-auto px-[30px] py-2.5 text-black font-semibold leading-[1.5] uppercase bg-secondary border-0 rounded-[50px] cursor-pointer drop-shadow-[1px_2px_4px_var(--color-shadow)]
          bottom-[70px] max-[1367px]:min-[1301px]:bottom-[55px] max-[1301px]:min-xl:bottom-[31px] max-xl:min-lg:bottom-[26px] max-lg:min-sm:bottom-[27px] max-sm:min-[470px]:bottom-[50px] max-[470px]:bottom-[31px]
          left-25 max-xl:min-sm:left-[77px] max-sm:left-[27px]
          text-[24px] max-[1301px]:min-xl:text-[22px] max-xl:min-[376px]:text-[17px] max-[376px]:text-[16px]
          min-w-[219px] max-[1301px]:min-xl:min-w-[270px] max-xl:min-sm:min-w-50 max-sm:min-[376px]:min-w-[130px] max-[376px]:min-w-[110px] max-[376px]:w-[110px]
          h-[50px] max-[1301px]:min-xl:h-15 max-sm:h-10"
        onClick={onLogin}
      >
        Login
      </button>
    </div>
  )
}

export default BannerSlider
