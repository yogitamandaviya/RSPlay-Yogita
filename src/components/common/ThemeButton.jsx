// Dark pill button with the yellow border (reference class "loginbtn"): header Login, sidebar Download APK.
function ThemeButton({ className = '', children, ...props }) {
  return (
    <button
      className={`flex items-center justify-center w-[90%] ml-0 px-[25px] py-3 text-[14px] font-bold text-white bg-dark border border-solid border-secondary rounded-[50px] drop-shadow-[1px_2px_4px_var(--color-shadow)] hover:bg-secondary hover:text-white max-[415px]:px-6 max-[415px]:py-[9px] max-[415px]:text-[12px] ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default ThemeButton
