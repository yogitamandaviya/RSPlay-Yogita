import { Fragment, useState } from 'react'
import { casinoTree, darkThemeIcon, sidebarMenu, sportsTree } from '../../data/sidebar'
import ThemeButton from '../common/ThemeButton'
import SidebarItem, { SidebarIcon, sidebarLinkClasses } from './SidebarItem'
import SidebarTree from './SidebarTree'

// Left sidebar: fixed on desktop; below lg it slides in from the left when the header hamburger is clicked.
function Sidebar({ open = false }) {
  const [activeItem, setActiveItem] = useState('home')
  const [expanded, setExpanded] = useState({ sports: true, casino: false })
  const [darkTheme, setDarkTheme] = useState(false)

  const handleClick = (item) => {
    if (item.expandable) setExpanded((current) => ({ ...current, [item.id]: !current[item.id] }))
    else setActiveItem(item.id)
  }

  return (
    <div
      id="sidebar"
      className={`fixed top-[98px] bottom-0 left-0 z-999 flex w-63 p-2.5 overflow-x-hidden overflow-y-auto bg-white shadow-[1.95px_1.95px_2.6px] shadow-black/15 transition-all duration-500 ease-[ease] max-lg:top-[70px] ${open ? 'max-lg:left-0 max-[501px]:w-full' : 'max-lg:-left-65'}`}
    >
      <ul className="w-full pl-0">
        {sidebarMenu.map((item) => (
          <Fragment key={item.id}>
            <SidebarItem
              item={item}
              active={activeItem === item.id}
              open={Boolean(expanded[item.id])}
              onClick={() => handleClick(item)}
            >
              {item.id === 'sports' && <SidebarTree items={sportsTree} label="Events Tree" />}
            </SidebarItem>
            {/* The reference renders the casino tree after the Casino row, not inside it */}
            {item.id === 'casino' && expanded.casino && (
              <li className="list-none">
                <SidebarTree items={casinoTree} label="Casino Tree" />
              </li>
            )}
          </Fragment>
        ))}

        <li className="list-none my-2">
          <ThemeButton>Download APK</ThemeButton>
        </li>

        <li className="list-none my-2">
          <a className={`${sidebarLinkClasses} items-baseline justify-between w-full`}>
            <div className="flex items-center w-3/4">
              <SidebarIcon src={darkThemeIcon} alt="darkmode" />
              <span>Dark Theme</span>
            </div>
            <div className="form-check form-switch">
              <input
                id="mySwitch"
                type="checkbox"
                className="form-check-input [transform:scale(1.6)] checked:bg-secondary checked:border-secondary focus:border-switch-focus focus:shadow-none"
                checked={darkTheme}
                onChange={(event) => setDarkTheme(event.target.checked)}
              />
            </div>
          </a>
        </li>

        {/* Bottom spacer (reference: <p>&nbsp;</p>) */}
        <li className="list-none h-6 mb-4" aria-hidden="true"></li>
      </ul>
    </div>
  )
}

export default Sidebar
