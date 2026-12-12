import { useState } from 'react'
import { mobileMenu } from '../../data/navigation'
import HeaderMenuItem from './HeaderMenuItem'

// Scrollable strip under the fixed header, only shown below the lg breakpoint.
// The descendant scrollbar rule matches the reference: it hides the sub-strip's scrollbar, not the strip's own.
const scrollMenuClasses = 'w-full whitespace-nowrap overflow-y-hidden [&_::-webkit-scrollbar]:hidden'
const listClasses = 'w-full pl-0 mb-0'
// Top-to-bottom yellow gradient, interpolated in sRGB like the reference's linear-gradient()
const gradientClasses = 'bg-linear-to-b/srgb from-secondary to-secondary-dark'

function MobileMenu() {
  const [activeItem, setActiveItem] = useState(null)
  const [openItem, setOpenItem] = useState(null)

  const toggleOpen = (id) => setOpenItem((current) => (current === id ? null : id))

  return (
    <div className={`hidden max-lg:flex max-lg:h-[55px] max-lg:mt-[70px] max-lg:text-black ${gradientClasses}`}>
      <div className={scrollMenuClasses}>
        <ul className={listClasses}>
          {mobileMenu.map((item) => {
            if (!item.children) {
              return (
                <HeaderMenuItem
                  key={item.id}
                  item={item}
                  active={activeItem === item.id}
                  onClick={() => setActiveItem(item.id)}
                />
              )
            }

            const isOpen = openItem === item.id
            return (
              <HeaderMenuItem key={item.id} item={item} open={isOpen} onClick={() => toggleOpen(item.id)}>
                <div
                  className={`absolute top-[125px] left-1/2 -translate-x-1/2 z-2 flex w-full h-7 overflow-x-scroll ${gradientClasses} ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                >
                  <div>
                    <ul className={listClasses}>
                      {item.children.map((child) => (
                        <HeaderMenuItem
                          key={child.id}
                          item={child}
                          nested
                          active={activeItem === child.id}
                          onClick={() => setActiveItem(child.id)}
                        />
                      ))}
                    </ul>
                  </div>
                </div>
              </HeaderMenuItem>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default MobileMenu
