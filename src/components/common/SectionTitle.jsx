// Prev/next button of a section carousel (yellow rounded square, disabled when nothing to scroll).
function ArrowButton({ direction, disabled, onClick }) {
  const side = direction === 'left' ? '-left-[69px] max-md:-left-[58px]' : 'right-[5px]'
  return (
    <button
      type="button"
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
      className={`absolute top-[72%] -translate-y-1/2 z-8 flex items-center justify-center w-[27px] h-[27px] text-white bg-secondary border-0 rounded-lg outline-none appearance-none cursor-pointer backdrop-blur-[10px] transition-all duration-300 ease-[ease] disabled:cursor-not-allowed disabled:opacity-60 max-md:w-[25px] max-md:h-6 max-md:text-[12px] ${side}`}
      disabled={disabled}
      onClick={onClick}
    >
      <i className={`fa fa-chevron-${direction}`}></i>
    </button>
  )
}

// Section heading (optional icon + title) with optional carousel arrows on the right (reference class "maintitle").
// prevDisabled / nextDisabled grey out one arrow each.
function SectionTitle({ icon, iconAlt, title, onPrev, onNext, prevDisabled = false, nextDisabled = false, className = 'mb-px' }) {
  return (
    <div className={`flex items-center justify-between mt-1 ${className}`}>
      <div className="flex items-center">
        {icon && (
          <span>
            <img
              className="w-[27px] mr-2.5 max-[415px]:w-[25px] max-[415px]:-mt-2 max-[415px]:mr-0.5"
              alt={iconAlt}
              src={icon}
            />
          </span>
        )}
        <h2 className="m-0 text-[19px] font-medium leading-[1.2] text-text max-[415px]:text-[15px]">{title}</h2>
      </div>
      {(onPrev || onNext) && (
        <div className="relative">
          <ArrowButton direction="left" disabled={prevDisabled} onClick={onPrev} />
          <ArrowButton direction="right" disabled={nextDisabled} onClick={onNext} />
        </div>
      )}
    </div>
  )
}

export default SectionTitle
