import p1 from '../assets/images/hotel.webp'
import p2 from '../assets/images/crypto.webp'
import p3 from '../assets/images/khmer_tourist.webp'
import p4 from '../assets/images/lumiere.webp'
import p5 from '../assets/images/coffee.webp'
import p6 from '../assets/images/food.webp'
import p7 from '../assets/images/library.webp'
import p8 from '../assets/images/gamax.webp'
const GH = 'https://github.com/Chana758'

// Keep each description to 1-2 sentences and at most 5 tags, so the cards line up.
export const projects = [
  {
    id: 'library',
    type: 'fullstack',
    title: 'Smart Nexus LMS',
    description:
      'Library system for a university in Phnom Penh. Staff scan a member card, then the book; overdue fines add up every day and are paid by KHQR, confirmed by Bakong. Khmer and English. Team project with Vyza.',
    image: p7,
    tags: ['Vue.js', 'Pinia', 'Laravel', 'PostgreSQL', 'KHQR'],
    links: [
      { label: 'Live demo', url: 'https://smart-nexus-lms.vercel.app' },
      { label: 'Frontend', url: `${GH}/SYSTEM_LMS` },
      { label: 'Backend', url: `${GH}/SYSTEM_LMS_API` },
    ],
  },
  {
    id: 'gamax',
    type: 'fullstack',
    title: 'GAMMAX E-Commerce',
    description:
      'Online shop for gaming gear with KHQR or cash on delivery. Prices are checked on the server and stock is locked, so the last item is never sold twice. Staff order center with refunds and invoices; 204 automated tests.',
    image: p8,
    tags: ['React.js', 'Redux Toolkit', 'Laravel', 'PostgreSQL', 'PHPUnit'],
    links: [
      { label: 'Live demo', url: 'https://ec-gamax.vercel.app' },
      { label: 'Frontend', url: `${GH}/EC-GAMAX-Front` },
      { label: 'Backend', url: `${GH}/GAMAX_API` },
    ],
  },
  {
    id: 'food-shop',
    type: 'fullstack',
    title: 'Khmer-Fresh Food Shop',
    description:
      'Restaurant ordering system for admins, staff and customers: products, orders, tables and reservations, plus a POS for cash, card and KHQR (simulated).',
    image: p6,
    tags: ['React.js', 'Tailwind CSS', 'Laravel', 'PostgreSQL', 'Docker'],
    links: [
      { label: 'Live demo', url: 'https://food-shop-api.vercel.app' },
      { label: 'Frontend', url: `${GH}/Food_Shop_API` },
      { label: 'Backend', url: `${GH}/Food_Shop_Backend` },
    ],
  },
  {
    id: 'hotel',
    type: 'fullstack',
    title: 'KETO Hotel Booking',
    description:
      'Hotel website built from a free template, with a Laravel admin panel I added: rooms, bookings by date, gallery, messages and site settings.',
    image: p1,
    tags: ['Laravel', 'Blade', 'Bootstrap', 'MySQL'],
    links: [
      { label: 'Live demo', url: 'https://hotel-2xmb.onrender.com' },
      { label: 'Code', url: `${GH}/Hotel` },
    ],
  },
  {
    id: 'cryptography',
    type: 'frontend',
    title: 'Cryptography Lab',
    description:
      'Interactive learning site for classical ciphers, transposition and RSA, with quizzes to test understanding.',
    image: p2,
    tags: ['React.js', 'Tailwind CSS'],
    links: [
      { label: 'Live demo', url: 'https://crytography-dusky.vercel.app/' },
      { label: 'Code', url: `${GH}/CRYTOGRAPHY` },
    ],
  },
  {
    id: 'khmerjourney',
    type: 'frontend',
    title: 'KhmerJourney',
    description:
      'Cambodia travel guide: provinces, temples and cities, with a Phnom Penh explorer and a page for each place. The login screens are UI only.',
    image: p3,
    tags: ['React.js', 'Tailwind CSS'],
    links: [
      { label: 'Live demo', url: 'https://tourist-cambodia-n9eq.vercel.app' },
      { label: 'Code', url: `${GH}/Tourist_CAMBODIA` },
    ],
  },
  {
    id: 'lumiere',
    type: 'frontend',
    title: 'Lumière',
    description:
      'Skincare shop with a storefront, admin dashboard and staff POS. Firestore security rules enforce the admin, staff and customer roles. Payments are simulated.',
    image: p4,
    tags: ['React.js', 'Tailwind CSS', 'Firebase'],
    links: [
      { label: 'Live demo', url: 'https://skincare-firebase.vercel.app' },
      { label: 'Code', url: `${GH}/Skincare_Firebase` },
    ],
  },
  {
    id: 'brew-soul',
    type: 'frontend',
    title: 'Brew & Soul',
    description:
      'Responsive coffee shop website in plain HTML, CSS and JavaScript: dark mode, filterable menu, testimonial carousel and photo gallery.',
    image: p5,
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live demo', url: 'https://coffee-shop-five-ochre.vercel.app' },
      { label: 'Code', url: `${GH}/Coffee_Shop` },
    ],
  },
]
