import SlickSlider from 'react-slick'

// react-slick is CommonJS: depending on the bundler, its default export can arrive wrapped
// in { default: Slider }. Resolve it once here; import Slider from this file, not from 'react-slick'.
const Slider = SlickSlider.default ?? SlickSlider

export default Slider
