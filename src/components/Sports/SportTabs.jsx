// Sport tab: dark rounded box, yellow with an orange inner glow when active or hovered.
// The tab icon is drawn faded in the right corner through the ::after pseudo-element.
const tabClasses = [
  'relative flex justify-center items-center overflow-hidden list-none cursor-pointer border-b-3 border-b-transparent rounded-[10px] bg-text text-white font-bold uppercase',
  'hover:bg-secondary hover:shadow-[inset_0_0_14px_11px_var(--color-secondary-dark)]',
  // width, margin, padding, font size, line height
  'w-50 max-lg:min-md:w-40 max-lg:min-md:min-w-40 max-md:min-[415px]:w-[170px] max-md:min-[415px]:min-w-[170px] max-[415px]:w-25 max-[415px]:min-w-25 max-[415px]:text-wrap',
  'mr-2.5 max-xl:mr-[5px] px-[30px] py-[15px] max-xl:px-5 max-xl:min-lg:py-2.5 max-lg:py-3.5',
  'text-[16px] max-xl:min-lg:text-[10px] max-lg:min-[415px]:text-[14px] max-[415px]:text-[11px]',
  'max-lg:min-md:leading-[21px] max-md:min-[415px]:leading-6 max-[415px]:leading-[17px]',
  // corner icon
  "after:content-[''] after:absolute after:-right-[3px] after:z-5 after:opacity-60 after:bg-(image:--tab-icon) after:bg-contain after:bg-no-repeat after:bg-[position:0_0]",
  'after:w-[27%] max-sm:min-[415px]:after:w-[30%] max-[415px]:after:w-[40%] after:h-15 max-[415px]:after:h-[66px]',
  'after:top-[5px] max-lg:min-sm:after:top-2 max-sm:min-[415px]:after:top-[18px] max-[415px]:after:top-3.5',
].join(' ')

const activeClasses = 'bg-secondary! shadow-[inset_0_0_14px_11px_var(--color-secondary-dark)]'

// Row of sport tabs; scrolls horizontally below lg.
function SportTabs({ tabs, activeTab, onSelect }) {
  return (
    <div className="w-full h-auto mr-2.5 mb-2.5 [&::-webkit-scrollbar]:hidden max-lg:block max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:whitespace-nowrap">
      <ul className="flex w-full pl-0 mb-0 max-sm:min-[415px]:h-[65px] max-[415px]:h-13">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={`${tabClasses} ${activeTab === tab.id ? activeClasses : ''}`}
            style={{ '--tab-icon': `url(${tab.icon})` }}
            onClick={() => onSelect(tab.id)}
          >
            {tab.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SportTabs
