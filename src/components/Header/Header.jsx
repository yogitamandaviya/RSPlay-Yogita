import { useState } from "react";
import { Container } from "react-bootstrap";
import { headerMenu, logoSrc } from "../../data/navigation";
import HeaderMenuItem from "./HeaderMenuItem";
import MobileMenu from "./MobileMenu";
import ThemeButton from "../common/ThemeButton";

// onMenuToggle opens/closes the sidebar below lg; onLogin is a hook for the login modal (not built yet).
function Header({ onMenuToggle, onLogin }) {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <>
      <header className="fixed top-0 z-9 flex items-center w-full min-h-[70px] bg-primary text-text max-lg:px-[5px]">
        <Container fluid className="max-[415px]:p-0">
          <div
            className="flex justify-between items-center max-lg
          :mt-0.5 max-sm:my-[5px]"
          >
            <div className="flex items-center w-75 cursor-pointer max-[391px]:w-55">
              <span className="mr-[7px]" onClick={onMenuToggle}>
                <i
                  className="fa fa-bars hidden text-black max-lg:block max-md:text-white"
                  aria-hidden="true"
                ></i>
              </span>
              <img
                className="w-full max-lg:min-sm:w-3/4 max-sm:min-[470px]:w-[58%] max-[470px]:w-[85%] max-[415px]:w-4/5 max-[391px]:w-full"
                src={logoSrc}
                alt=""
              />
            </div>

            <div className="w-full whitespace-nowrap overflow-y-hidden [&_::-webkit-scrollbar]:hidden max-lg:hidden">
              <ul className="w-full pl-0 mb-0">
                {headerMenu.map((item) => (
                  <HeaderMenuItem
                    key={item.id}
                    item={item}
                    active={activeItem === item.id}
                    onClick={() => setActiveItem(item.id)}
                  />
                ))}
              </ul>
            </div>

            <div className="flex gap-1.5 max-[376px]:gap-1">
              <ThemeButton id="loginBtn" onClick={onLogin}>
                Login
              </ThemeButton>
            </div>
          </div>
        </Container>
      </header>
      <MobileMenu />
    </>
  );
}

export default Header;
