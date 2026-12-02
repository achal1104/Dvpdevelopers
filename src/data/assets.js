// const b = import.meta.env.BASE_URL
// const img = (n) => `${b}images/${n}.jpg`

// export const IMG = {
//   front: img('render-front'),
//   corner: img('render-corner'),
//   garden: img('render-garden'),
//   aerialEntry: img('aerial-entry'),
//   aerialTerrace: img('aerial-terrace'),
//   site: img('site-layout'),
//   ground: img('ground-parking'),
//   basement: img('basement'),
//   wingA: img('a-wing'),
//   wingB: img('b-wing'),
//   bhk1: img('1bhk'),
//   bhk2: img('2bhk')
// }

// const U = (id) => `https://unsplash.com/photos/${id}/download?force=true&w=1920`
// // Unsplash (free to use) images with a local project-render fallback if the remote image cannot load
// export const STOCK = {
//   balconies: { src: U('nnxn1W89gWk'), fallback: img('hero-facade'), alt: 'Modern apartment building with balconies' },
//   skyline: { src: U('U_2ZeGGtNH4'), fallback: img('hero-sky'), alt: 'Modern apartment building against a clear sky' },
//   pattern: { src: U('cAFawuknN24'), fallback: img('hero-facade'), alt: 'Pattern of balconies on a modern building' },
//   clear: { src: U('KkYihWTf6Tw'), fallback: img('hero-sky'), alt: 'Apartment building with balconies' },
//   living: { src: U('L-ElUSrO9nA'), fallback: img('hero-terrace'), alt: 'Modern living room' },
//   light: { src: U('KVyxW1Gd-48'), fallback: img('hero-stilt'), alt: 'Light, modern interior' },
//   glass: { src: U('YGMHviohBpU'), fallback: img('hero-entrance'), alt: 'Interior with large glass windows' }
// }
// export const HERO = { location: img('hero-location'), facade: img('hero-facade'), terrace: img('hero-terrace'), entrance: img('hero-entrance'), stilt: img('hero-stilt'), sky: img('hero-sky') }

// export const NAV = [
//   { to: '/', label: 'Home' },
//   { to: '/about', label: 'About Project' },
//   { to: '/architecture', label: 'Architecture' },
//   { to: '/floor-plans', label: 'Floor Plans' },
//   { to: '/gallery', label: 'Gallery' },
//   { to: '/amenities', label: 'Amenities' },
//   { to: '/location', label: 'Location' },
//   { to: '/contact', label: 'Contact' }
// ]

// // Add the official DVP Developers WhatsApp number here (digits with country code). Leave empty to hide the button.
// export const WHATSAPP_NUMBER = '917410716166'

// export const CONTACT = {
//   phone: '+91 74107 16166',
//   phoneHref: 'tel:+917410716166',
//   offices: [
//     {
//       label: 'Head Office – Baner',
//       lines: ['Sr No. 104/1, Sadanand Business Center, 9th Floor,', 'NH 48, Pashan Hwy Side Rd, Baner, Pune,', 'Maharashtra 411045'],
//       map: 'Sadanand Business Center, Baner, Pune, Maharashtra 411045'
//     },
//     {
//       label: 'Office – Narhe',
//       lines: ['Office No. 201, Navale Icon, Navale Bridge,', 'Wadgaon Budruk, Narhe, Pune,', 'Maharashtra 411041'],
//       map: 'Navale Icon, Navale Bridge, Narhe, Pune, Maharashtra 411041'
//     }
//   ]
// }
// export const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

// export const GALLERY = [
//   { src: IMG.front, title: 'Southern Facade at Dusk', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
//   { src: IMG.corner, title: 'Corner Elevation', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
//   { src: IMG.garden, title: 'Landscaped Frontage', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
//   { src: IMG.front, title: 'Contemporary Facade Render', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
//   { src: IMG.corner, title: 'Vertical Fin Detailing', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
//   { src: IMG.garden, title: 'Stilt Level and Garden', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
//   { src: IMG.aerialEntry, title: 'Aerial View with Entrance Garden', cat: 'Aerial Views', ratio: 'aspect-[16/9]' },
//   { src: IMG.aerialTerrace, title: 'Aerial View with Terrace Landscape', cat: 'Aerial Views', ratio: 'aspect-[16/9]' },
//   { src: IMG.site, title: 'Site Layout with Typical Floor', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
//   { src: IMG.ground, title: 'Ground / Parking Floor Plan', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
//   { src: IMG.basement, title: 'Basement Floor Plan', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
//   { src: IMG.wingA, title: 'A Wing Typical Floor Plan', cat: 'A Wing Plans', ratio: 'aspect-[3/4]' },
//   { src: IMG.wingB, title: 'B Wing Typical Floor Plan', cat: 'B Wing Plans', ratio: 'aspect-[3/4]' },
//   { src: IMG.bhk1, title: '1 BHK Apartment Plan', cat: 'Apartment Interiors / Floor Plans', ratio: 'aspect-[5/4]' },
//   { src: IMG.bhk2, title: '2 BHK Apartment Plan', cat: 'Apartment Interiors / Floor Plans', ratio: 'aspect-[10/11]' }
// ]
// export const CATEGORIES = ['All', 'Building Exterior', 'Architectural Renders', 'Aerial Views', 'Site Layout', 'A Wing Plans', 'B Wing Plans', 'Apartment Interiors / Floor Plans']
const b = import.meta.env.BASE_URL
const img = (n) => `${b}images/${n}.jpg`

export const IMG = {
  front: img('render-front'),
  corner: img('render-corner'),
  garden: img('render-garden'),
  aerialEntry: img('aerial-entry'),
  aerialTerrace: img('aerial-terrace'),
  site: img('site-layout'),
  ground: img('ground-parking'),
  basement: img('basement'),
  wingA: img('a-wing'),
  wingB: img('b-wing'),
  bhk1: img('1bhk'),
  bhk2: img('2bhk')
}

const U = (id) => `https://unsplash.com/photos/${id}/download?force=true&w=1920`
// Unsplash (free to use) images with a local project-render fallback if the remote image cannot load
export const STOCK = {
  balconies: { src: U('nnxn1W89gWk'), fallback: img('hero-facade'), alt: 'Modern apartment building with balconies' },
  skyline: { src: U('U_2ZeGGtNH4'), fallback: img('hero-sky'), alt: 'Modern apartment building against a clear sky' },
  pattern: { src: U('cAFawuknN24'), fallback: img('hero-facade'), alt: 'Pattern of balconies on a modern building' },
  clear: { src: U('KkYihWTf6Tw'), fallback: img('hero-sky'), alt: 'Apartment building with balconies' },
  living: { src: U('L-ElUSrO9nA'), fallback: img('hero-terrace'), alt: 'Modern living room' },
  light: { src: U('KVyxW1Gd-48'), fallback: img('hero-stilt'), alt: 'Light, modern interior' },
  glass: { src: U('YGMHviohBpU'), fallback: img('hero-entrance'), alt: 'Interior with large glass windows' }
}
export const HERO = { location: img('hero-location'), facade: img('hero-facade'), terrace: img('hero-terrace'), entrance: img('hero-entrance'), stilt: img('hero-stilt'), sky: img('hero-sky') }

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Project' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/floor-plans', label: 'Floor Plans' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' }
]

// Add the official DVP Developers WhatsApp number here (digits with country code). Leave empty to hide the button.
export const WHATSAPP_NUMBER = '917410716166'

export const CONTACT = {
  phone: '+91 74107 16166',
  phoneHref: 'tel:+917410716166',
  offices: [
    {
      label: 'Head Office – Baner',
      lines: ['Sr No. 104/1, Sadanand Business Center, 9th Floor,', 'NH 48, Pashan Hwy Side Rd, Baner, Pune,', 'Maharashtra 411045'],
      map: 'Sadanand Business Center, Baner, Pune, Maharashtra 411045'
    },
    {
      label: 'Office – Narhe',
      lines: ['Office No. 201, Navale Icon, Navale Bridge,', 'Wadgaon Budruk, Narhe, Pune,', 'Maharashtra 411041'],
      map: 'Navale Icon, Navale Bridge, Narhe, Pune, Maharashtra 411041'
    }
  ]
}
export const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const GALLERY = [
  { src: IMG.front, title: 'Southern Facade at Dusk', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
  { src: IMG.corner, title: 'Corner Elevation', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
  { src: IMG.garden, title: 'Landscaped Frontage', cat: 'Building Exterior', ratio: 'aspect-[16/9]' },
  { src: IMG.front, title: 'Contemporary Facade Render', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
  { src: IMG.corner, title: 'Vertical Fin Detailing', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
  { src: IMG.garden, title: 'Stilt Level and Garden', cat: 'Architectural Renders', ratio: 'aspect-[16/9]' },
  { src: IMG.aerialEntry, title: 'Aerial View with Entrance Garden', cat: 'Aerial Views', ratio: 'aspect-[16/9]' },
  { src: IMG.aerialTerrace, title: 'Aerial View with Terrace Landscape', cat: 'Aerial Views', ratio: 'aspect-[16/9]' },
  { src: IMG.site, title: 'Site Layout with Typical Floor', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
  { src: IMG.ground, title: 'Ground / Parking Floor Plan', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
  { src: IMG.basement, title: 'Basement Floor Plan', cat: 'Site Layout', ratio: 'aspect-[3/4]' },
  { src: IMG.wingA, title: 'A Wing Typical Floor Plan', cat: 'A Wing Plans', ratio: 'aspect-[3/4]' },
  { src: IMG.wingB, title: 'B Wing Typical Floor Plan', cat: 'B Wing Plans', ratio: 'aspect-[3/4]' },
  { src: IMG.bhk1, title: '1 BHK Apartment Plan', cat: 'Apartment Interiors / Floor Plans', ratio: 'aspect-[5/4]' },
  { src: IMG.bhk2, title: '2 BHK Apartment Plan', cat: 'Apartment Interiors / Floor Plans', ratio: 'aspect-[10/11]' }
]
export const CATEGORIES = ['All', 'Building Exterior', 'Architectural Renders', 'Aerial Views', 'Site Layout', 'A Wing Plans', 'B Wing Plans', 'Apartment Interiors / Floor Plans']