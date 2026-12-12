// Shared look of every sidebar row link: yellow fade on hover / when active.
export const sidebarLinkClasses =
  'relative flex px-2.5 py-1 text-[14px] font-bold text-text no-underline cursor-pointer rounded-l-[50px] hover:bg-linear-to-r/srgb hover:from-secondary hover:to-fade'

// Round dark icon badge used in front of each sidebar label.
export function SidebarIcon({ src, alt }) {
  return (
    <span className="flex justify-center items-center overflow-hidden w-8 h-8 mr-[5px] bg-text rounded-[50px]">
      <img className="w-8" alt={alt} src={src} />
    </span>
  )
}

// One sidebar link; expandable items show a caret and render their content (children) below the link.
function SidebarItem({ item, active = false, open = false, onClick, children }) {
  return (
    <li className="list-none mb-0.5">
      <a
        className={`${sidebarLinkClasses} items-center ${active ? 'bg-linear-to-r/srgb from-secondary to-fade' : ''}`}
        onClick={onClick}
      >
        <SidebarIcon src={item.icon} alt={item.alt} />
        {item.label}
        {item.expandable && (
          <span className="absolute right-2.5">
            <i className={`fa ${open ? 'fa-caret-down' : 'fa-caret-right'}`} aria-hidden="true"></i>
          </span>
        )}
      </a>
      {open && children}
    </li>
  )
}

export default SidebarItem
