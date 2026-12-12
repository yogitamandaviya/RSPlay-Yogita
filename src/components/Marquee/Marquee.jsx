import { useEffect, useRef, useState } from 'react'

const SPEED = 50 // px per second, like the reference marquee

// One scrolling copy of the message; two copies run side by side so the loop has no gap.
function MarqueeCopy({ text, copyRef }) {
  return (
    <div ref={copyRef} className="flex flex-[0_0_auto] flex-row items-center min-w-full animate-marquee">
      <i className="fa fa-bullhorn mr-1.5" aria-hidden="true"></i>
      <div>{text}</div>
      <span className="inline-block w-80"></span>
    </div>
  )
}

// Yellow "Welcome" strip under the header: fixed on desktop, in the page flow below lg.
function Marquee({ text = 'Welcome To Our New Version Exchange.....' }) {
  const copyRef = useRef(null)
  const [duration, setDuration] = useState(null)

  // Scroll at a constant speed whatever the screen width: duration = copy width / speed.
  useEffect(() => {
    const copy = copyRef.current
    const observer = new ResizeObserver(() => setDuration(copy.offsetWidth / SPEED))
    observer.observe(copy)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="fixed top-[70px] z-1000 flex items-center w-full h-7 bg-marquee max-lg:relative max-lg:top-0 max-lg:z-0">
      <div className="w-full px-3">
        <div
          className="relative flex flex-row items-center w-full h-7 overflow-hidden text-[12px] font-bold leading-[30px] text-white"
          style={duration ? { '--marquee-duration': `${duration}s` } : undefined}
        >
          <MarqueeCopy text={text} copyRef={copyRef} />
          <MarqueeCopy text={text} />
        </div>
      </div>
    </div>
  )
}

export default Marquee
