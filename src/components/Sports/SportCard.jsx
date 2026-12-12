// Card heights per screen width, as on the reference
const heightClasses =
  'h-[230px] max-[1501px]:min-[1367px]:h-[210px] max-[1367px]:min-[1301px]:h-[205px] max-[1301px]:min-xl:h-49 max-xl:min-lg:h-37 max-lg:min-md:h-40 max-md:min-sm:h-[210px] max-sm:min-[501px]:h-40 max-[501px]:min-[470px]:h-[190px] max-[470px]:min-[391px]:h-[167px] max-[391px]:min-[321px]:h-[139px] max-[321px]:h-[119px]'

// Sport card: player picture on a dark background, name at the bottom, green glow on hover (wide screens).
// Widths are !important to override the inline width: 100% that react-slick sets on each slide's child.
// react-slick passes style/tabIndex to the slide's child, so they are forwarded here.
function SportCard({ sport, style, tabIndex }) {
  return (
    <div
      className={`group relative inline-block w-[205px]! mr-[11px] overflow-hidden rounded-[10px] cursor-pointer bg-[url(/images/sports/sportbg.png)] bg-cover bg-top bg-no-repeat max-[1501px]:w-full! ${heightClasses}`}
      style={style}
      tabIndex={tabIndex}
    >
      <div>
        <img
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full hover:-bottom-5 hover:transition-all hover:duration-500 hover:ease-[ease]"
          alt={sport.label}
          src={sport.image}
        />
      </div>
      <div className="absolute bottom-[15px] w-full text-center text-[24px] leading-[26px] font-semibold uppercase text-white max-xl:text-[14px] max-[415px]:bottom-[5px]">
        {sport.label}
      </div>
      <div className="w-full h-screen opacity-0 bg-linear-to-b/srgb from-black/0 to-success/72 to-75% group-hover:opacity-100 max-xl:h-auto"></div>
    </div>
  )
}

export default SportCard
