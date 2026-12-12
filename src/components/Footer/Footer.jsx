import Partners from './Partners'

// Shared type for both footer lines (only the color differs)
const textClasses =
  'mt-3.5 text-[14px] leading-[21px] font-semibold max-md:min-[375px]:mt-2 max-md:min-[470px]:leading-5 max-[470px]:text-[12px] max-[470px]:leading-[15px] max-[375px]:m-1'

// Site footer (reference "footermain"): white panel right of the sidebar (full width below lg)
// with the Partners box, then the logo and two lines of text.
// The bottom padding keeps the text clear of the fixed mobile bottom nav.
function Footer() {
  return (
    <div className="ml-63 p-2.5 bg-white max-lg:m-0">
      <Partners />

      <footer className="flow-root px-3 max-md:min-[576px]:pb-[70px] max-[576px]:pb-15">
        <img className="w-75 h-auto max-[470px]:w-60" src="/images/footer/footerlogo.svg" alt="RSPlay" />
        <p className={`${textClasses} text-footer-text`}>
          By players for players! We offer a huge variety of slots and casino games. All of our slotmachines are RTP
          certified. Gamble Responsibly. 18+
        </p>
        <p className={`${textClasses} text-secondary-dark`}>100% SAFE Protected connection and encrypted data.</p>
      </footer>
    </div>
  )
}

export default Footer
