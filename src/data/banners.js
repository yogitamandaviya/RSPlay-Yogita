const BANNER_PATH = '/images/banner'

// Home page slider, same order as the reference: 5 site banners, then 5 common banners.
// `desktop` is shown above 767px, `mobile` at 767px and below.
export const banners = [
  { id: 'login-0', desktop: 'login-banner0.jpg', mobile: 'login-banner-mobile0.jpg' },
  { id: 'login-1', desktop: 'login-banner1.webp', mobile: 'login-banner-mobile1.webp' },
  { id: 'login-2', desktop: 'login-banner2.webp', mobile: 'login-banner-mobile2.webp' },
  { id: 'login-3', desktop: 'login-banner3.webp', mobile: 'login-banner-mobile3.webp' },
  { id: 'login-4', desktop: 'login-banner4.webp', mobile: 'login-banner-mobile4.webp' },
  { id: 'main-0', desktop: 'main-banner0.jpg', mobile: 'main-banner-mobile0.jpg' },
  { id: 'main-1', desktop: 'main-banner1.jpg', mobile: 'main-banner-mobile1.jpg' },
  { id: 'main-2', desktop: 'main-banner2.jpg', mobile: 'main-banner-mobile2.jpg' },
  { id: 'main-3', desktop: 'main-banner3.jpg', mobile: 'main-banner-mobile3.jpg' },
  { id: 'main-4', desktop: 'main-banner4.jpg', mobile: 'main-banner-mobile4.jpg' },
].map((banner) => ({
  ...banner,
  alt: 'banner',
  desktop: `${BANNER_PATH}/${banner.desktop}`,
  mobile: `${BANNER_PATH}/${banner.mobile}`,
}))

// Home promotion strip under the sports events: bonus offers, same order as the reference
export const promotions = [1, 2, 3, 4].map((n) => ({
  id: `bonus-${n}`,
  image: `/images/promotion/bonus-${n}.jpg`,
  alt: 'promotion',
}))
