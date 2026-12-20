// Central content for the page. Only verified business facts live here;
// anything not confirmed by the client has been left out deliberately.

export const business = {
  name: 'Ceramic Pro Bahrain',
  url: 'https://ceramicpro-bahrain.com/',
  phoneDisplay: '+973 1700 8585',
  phoneHref: 'tel:+97317008585',
  email: 'ceramicprobahrain@gmail.com',
  whatsappNumber: '97317008585',
  whatsappHref: 'https://wa.me/97317008585',
  country: 'Bahrain',
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Ceramic Pro', href: '#protection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

// Image metadata: intrinsic size + generated responsive widths.
// Files live in /public/images (see IMAGE_CREDITS.md for sources).
export const images = {
  hero: { name: 'hero', w: 2400, h: 1371, sizes: [640, 1024, 1600, 2400] },
  statement1: { name: 'statement-detail-1', w: 900, h: 600, sizes: [480, 900] },
  statement2: { name: 'statement-detail-2', w: 900, h: 496, sizes: [480, 900] },
  banner: { name: 'protection-banner', w: 2400, h: 1600, sizes: [640, 1024, 1600, 2400] },
  technology: { name: 'technology', w: 1400, h: 1867, sizes: [480, 800, 1400] },
  ceramic: { name: 'service-ceramic-coating', w: 1200, h: 1800, sizes: [480, 800, 1200] },
  ppf: { name: 'service-ppf', w: 1200, h: 2133, sizes: [480, 800, 1200] },
  detailing: { name: 'service-detailing', w: 1200, h: 1800, sizes: [480, 800, 1200] },
  windowFilm: { name: 'service-window-film', w: 1200, h: 1500, sizes: [480, 800, 1200] },
  gallery1: { name: 'gallery-1', w: 1200, h: 2400, sizes: [480, 800, 1200] },
  gallery2: { name: 'gallery-2', w: 1800, h: 1240, sizes: [640, 1024, 1800] },
  gallery3: { name: 'gallery-3', w: 1200, h: 1800, sizes: [480, 800, 1200] },
  gallery4: { name: 'gallery-4', w: 1800, h: 1130, sizes: [640, 1024, 1800] },
  gallery5: { name: 'gallery-5', w: 1200, h: 2133, sizes: [480, 800, 1200] },
  gallery6: { name: 'gallery-6', w: 1800, h: 1200, sizes: [640, 1024, 1800] },
  process: { name: 'process', w: 2000, h: 873, sizes: [640, 1024, 1600, 2000] },
  about: { name: 'about', w: 1200, h: 1800, sizes: [480, 800, 1200] },
  contact: { name: 'contact', w: 2400, h: 1600, sizes: [640, 1024, 1600, 2400] },
}

export const services = [
  {
    id: 'ceramic-coating',
    number: '01',
    title: 'Ceramic Coating',
    short: 'Gloss and a hydrophobic surface layer',
    body: 'A ceramic coating bonds to the paintwork to form a hard, glossy protective layer. It deepens the finish, helps the surface shed water and contamination, and makes routine washing easier.',
    image: images.ceramic,
    alt: 'Microfibre cloth resting on the glossy red paintwork of a car',
  },
  {
    id: 'ppf',
    number: '02',
    title: 'KAVACA Paint Protection Film',
    titleShort: 'KAVACA PPF',
    short: 'A clear barrier against chips and wear',
    body: 'A clear film applied to painted panels to help guard against stone chips, road debris and everyday wear. The finish is discreet, so the original colour and character of the car stay on show.',
    image: images.ppf,
    alt: 'Front bonnet and headlight of a silver sports car against a black background',
  },
  {
    id: 'detailing',
    number: '03',
    title: 'Auto Detailing',
    short: 'Exterior and interior, prepared properly',
    body: 'Professional exterior and interior care — from a thorough wash and paint decontamination to machine polishing and final presentation, according to the package you choose.',
    image: images.detailing,
    alt: 'Black car covered in wash foam during a hand wash',
  },
  {
    id: 'window-film',
    number: '04',
    title: 'Window Film',
    short: 'Heat, UV, glare and privacy',
    body: 'Window film helps manage solar heat and UV exposure, reduces glare and adds privacy — for a more comfortable cabin in the Bahrain climate.',
    image: images.windowFilm,
    alt: 'Tinted side glass of a dark car reflecting warm evening light',
  },
]

// A general guide to which service addresses which concern.
// Deliberately qualitative — no performance figures.
export const protectionMatrix = {
  columns: ['Ceramic Coating', 'KAVACA PPF', 'Detailing', 'Window Film'],
  rows: [
    { concern: 'Gloss & depth of finish', marks: [1, 0, 1, 0] },
    { concern: 'Water & dirt repellence', marks: [1, 0, 0, 0] },
    { concern: 'Stone chips & road debris', marks: [0, 1, 0, 0] },
    { concern: 'Everyday scuffs on paint', marks: [0, 1, 0, 0] },
    { concern: 'Swirls & dull paint', marks: [0, 0, 1, 0] },
    { concern: 'Cabin heat & glare', marks: [0, 0, 0, 1] },
    { concern: 'UV exposure inside the cabin', marks: [0, 0, 0, 1] },
    { concern: 'Interior presentation', marks: [0, 0, 1, 0] },
  ],
}

export const gallery = [
  { image: images.gallery1, alt: 'Black car parked on a steel grid floor, seen from above', shape: 'portrait' },
  { image: images.gallery2, alt: 'Two black supercars with doors raised beside a harbour', shape: 'landscape' },
  { image: images.gallery3, alt: 'Rear quarter of a black saloon with a red light bar', shape: 'portrait' },
  { image: images.gallery4, alt: 'Front of a black classic coupé with round headlights', shape: 'landscape' },
  { image: images.gallery5, alt: 'Black hatchback with headlights on in a dark car park', shape: 'portrait' },
  { image: images.gallery6, alt: 'Black and yellow sports car front end lit in a dark room', shape: 'landscape' },
]

export const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    body: 'We talk through the vehicle, how it is used and what matters most to you, then recommend the right service.',
  },
  {
    number: '02',
    title: 'Inspection',
    body: 'The vehicle is assessed under good light to understand the condition of the paint, glass and interior.',
  },
  {
    number: '03',
    title: 'Preparation',
    body: 'The relevant surfaces are cleaned and prepared. For coatings and film this is where most of the care goes.',
  },
  {
    number: '04',
    title: 'Application',
    body: 'The selected coating, film or detailing work is carried out methodically, panel by panel.',
  },
  {
    number: '05',
    title: 'Handover',
    body: 'We walk you through the finished vehicle, explain aftercare and agree any next steps.',
  },
]

export const aboutPillars = [
  {
    title: 'Professional application',
    body: 'Protection is only as good as its preparation and installation. Every job is approached methodically.',
  },
  {
    title: 'Product-led protection',
    body: 'Ceramic coating, KAVACA film and window film — each chosen for the surface it is designed to protect.',
  },
  {
    title: 'Customer care',
    body: 'Clear advice before the work, and clear aftercare guidance when you collect your vehicle.',
  },
]
