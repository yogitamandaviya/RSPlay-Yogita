import { partners as defaultPartners } from '../../data/games'
import SectionTitle from '../common/SectionTitle'

// "Partners" box: title (centered up to 767px) and the provider logos, wrapped and centered.
function Partners({ partners = defaultPartners }) {
  return (
    <>
      <SectionTitle title="Partners" className="mb-[7px] max-md:m-0 max-md:justify-center" />

      <div className="relative pb-2.5 mb-[15px] bg-white border-0 border-b border-divider">
        <ul className="inline-flex flex-wrap justify-center w-full mb-0 pt-2.5 px-[5px] pb-0 list-none max-md:pt-[5px] max-md:px-0">
          {partners.map((partner) => (
            <li key={partner.id}>
              <a
                className="flex items-center h-11 mb-[5px] cursor-pointer transition-[filter] duration-200 ease-out max-md:h-[31px] max-md:mb-[3px]"
                href="#"
              >
                <img
                  className="w-auto h-full object-contain my-[5px] mx-[3px] max-[321px]:my-0"
                  src={partner.image}
                  alt={partner.alt}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Partners
