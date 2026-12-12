const classNames = (...classes) => classes.filter(Boolean).join(" ");

/**
 * One sports item (icon + label) us
 * ed by the desktop header menu, the mobile strip
 * and the mobile "Sports" sub-strip.
 *
 * - nested: item sits inside a sub-strip (row layout, smaller icon image)
 * - open:   item has a sub-strip (children) that is currently shown
 */
function HeaderMenuItem({
  item,
  active = false,
  open = false,
  nested = false,
  onClick,
  children,
}) {
  const hasSubmenu = Boolean(children);

  return (
    <li
      className={classNames(
        "group inline-block list-none p-0 border-b-3 border-b-transparent",
        hasSubmenu && "group/submenu",
        nested && "mr-2.5",
      )}
    >
      <a
        className={classNames(
          "relative flex items-center text-[11px] font-bold uppercase no-underline cursor-pointer text-white max-lg:text-[12px]",
          nested
            ? "flex-row gap-0.5 p-0"
            : "flex-col px-2.5 py-2 max-lg:py-[5px]",
          hasSubmenu &&
            "before:content-[''] before:absolute before:z-[1000] before:left-0 before:-bottom-0.5 before:w-full before:border-10 before:border-solid before:border-transparent before:border-b-white",
          hasSubmenu && (open ? "before:opacity-100" : "before:opacity-0"),
        )}
        onClick={onClick}
      >
        <span
          className={classNames(
            "flex justify-center items-center overflow-hidden align-bottom w-8 h-8 mr-0 rounded-[50px] max-lg:w-[27px] max-lg:h-[27px]",
            active ? "bg-white" : "bg-text group-hover:bg-white",
            nested && "group-hover/submenu:bg-transparent!",
          )}
        >
          <img
            className={classNames(
              "h-auto w-8",
              nested ? "max-lg:w-[21px]" : "max-lg:w-[27px]",
            )}
            alt={item.alt}
            src={item.icon}
          />
        </span>
        {item.label}
      </a>
      {children}
    </li>
  );
}

export default HeaderMenuItem;
