import { Fragment } from 'react'
import { marketIcons } from '../../data/sports'

const ODDS_CELLS = ['back', 'lay', 'back', 'lay', 'back', 'lay']

// One event: name with Live badge and market icons, then six empty odds cells (display only, no betting).
function EventRow({ event }) {
  return (
    <div className="flex justify-between items-center mb-0 cursor-pointer max-md:flex-col">
      <div className="relative flex justify-between items-center w-[68%] min-h-[29px] px-[0.005rem] py-[0.003rem] cursor-pointer min-[1501px]:max-[1680px]:w-[73%] min-[1920px]:max-[2201px]:w-[95%] max-lg:w-[55%] max-md:w-full">
        <h3 className="flex items-center m-0 max-w-125 overflow-hidden text-ellipsis whitespace-nowrap text-[14px] leading-6 font-bold text-black max-xl:w-[55%] max-xl:text-[12px] max-xl:leading-5 max-[391px]:max-w-[230px] max-[375px]:max-w-50">
          {event.live && (
            <span className="inline-flex justify-center items-center w-[25px] h-4 mr-[3px] px-[5px] py-px rounded-[5px] bg-live text-[10px] leading-[11px] font-semibold text-white max-sm:-mt-px max-sm:leading-[19px]">
              Live
            </span>
          )}
          {event.name}
        </h3>
        <div>
          {event.markets.map((market) => (
            <span key={market}>
              <img className="w-auto h-[25px] mr-[3px] max-sm:h-6" alt={marketIcons[market].alt} src={marketIcons[market].src} />
            </span>
          ))}
        </div>
      </div>
      <ul className="relative flex justify-center gap-0.5 w-[32%] pl-0 mx-0 my-[2.5px] max-lg:w-[45%] max-md:w-full">
        {ODDS_CELLS.map((type, index) => (
          <li
            key={index}
            className={`flex flex-col justify-center items-center w-[65px] h-7 min-h-7 rounded-lg text-[14px] leading-[14px] font-bold text-black cursor-pointer max-lg:h-[25px] max-md:w-1/2 max-md:h-[27px] max-md:min-h-[27px] ${type === 'back' ? 'bg-back' : 'bg-lay'}`}
          ></li>
        ))}
        {event.suspended && (
          <span className="absolute flex justify-center items-center w-full h-[29px] m-0 rounded-lg bg-black/52 text-[0.656rem] font-bold capitalize text-suspended cursor-no-drop">
            SUSPENDED
          </span>
        )}
      </ul>
    </div>
  )
}

// White card listing the selected sport's events, with the 1 / X / 2 header (hidden below md).
function EventList({ events }) {
  return (
    <div className="m-0 pt-1 px-0.5 pb-[3px] rounded-[0.625rem] bg-white shadow-[0_0_1rem] shadow-black/10">
      {events.length === 0 ? (
        <div>
          <div className="flex justify-center items-center py-[30px] text-[16px] font-semibold text-black">No Active Events Found</div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center px-[0.325rem] py-[0.113rem] border-b border-border max-md:hidden">
            <div className="w-[63%] text-[10px] font-medium text-black/50 max-lg:w-[53%]"></div>
            <div className="flex justify-around items-center w-[32%] min-h-[26px] max-lg:w-[45%]">
              {['1', 'X', '2'].map((label) => (
                <span key={label} className="w-5 h-5 rounded-full bg-muted text-center text-[9px] leading-[21px] font-bold text-white">
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div>
            {events.map((event, index) => (
              <Fragment key={event.id}>
                {index > 0 && <div className="w-full h-0 border-b border-border">&nbsp;</div>}
                <EventRow event={event} />
              </Fragment>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default EventList
