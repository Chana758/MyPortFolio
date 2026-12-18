import p1 from '../assets/images/hotel.webp'
import p2 from '../assets/images/crypto.webp'
import p3 from '../assets/images/khmer_tourist.webp'
import p4 from '../assets/images/lumiere.webp'
import p5 from '../assets/images/coffee.webp'
import p6 from '../assets/images/food.webp'
import p7 from '../assets/images/library.webp'
import p8 from '../assets/images/gamax.webp'
const GH = 'https://github.com/Chana758'

export const projects = [
  {
    id: 'library',
    type: 'fullstack',
    title: 'Smart Nexus LMS',
    description:
      'University library system that replaces paper loan books and cash fines. Staff scan a member card, then the book; overdue fines are added daily and paid by KHQR, marked paid only when Bakong confirms. Door kiosk, reservations, member cards, reports, Khmer/English. Team project with Vyza. Free server: the first load takes about a minute.',
    image: p7,
    tags: ['Vue.js', 'Pinia', 'Tailwind CSS', 'Laravel', 'PostgreSQL', 'REST API', 'KHQR', 'Docker'],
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
      'Online shop for gaming gear in Cambodia. Customers pay with KHQR or cash on delivery; totals are calculated on the server and stock is locked so the last item is never sold twice. Staff use an order center for orders, payments, refunds and printed invoices. Laravel API with role-based permissions and 94 feature tests. The free server can take about a minute to wake up.',
    image: p8,
    tags: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Vite', 'JavaScript', 'Laravel', 'PostgreSQL', 'REST API', 'Docker'],
    links: [
      { label: 'Live demo', url: 'https://ec-gamax.vercel.app' },
      { label: 'Frontend', url: `${GH}/EC-GAMAX-Front` },
      { label: 'Backend', url: `${GH}/GAMAX_API` },
    ],
  },
  {
  id: 'food-shop',
  type: 'fullstack',
  title: 'Food Shop',
  description:
    'Restaurant ordering system with Admin, Staff and Customer roles. Manages products, orders, tables and reservations, with a POS that supports cash, card and KHQR payments (simulated). Demo with fake data.',
  image: p6,
  tags: ['React.js','Vite', 'Tailwind CSS', 'JavaScript', 'Laravel', 'PostgreSQL', 'REST API','Docker'],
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
      'Hotel booking website started from a free template and extended with a Laravel backend to practice admin panel development. Guests browse rooms, book by date and contact the hotel. Admins manage rooms, bookings, gallery, messages and site settings. Demo with fake data. Hosted on a free plan, so the first load can take about 50 seconds.',
    image: p1,
    tags: ['Laravel', 'PHP', 'Blade', 'Bootstrap', 'MySQL', 'Docker'],
    links: [
      { label: 'Live demo', url: 'https://hotel-2xmb.onrender.com' },
      { label: 'Code', url: `${GH}/Hotel` },
  ], 
},
  {
    id: 'cryptography',
    type: 'frontend',
    title: 'Cryptography',
    description:
      'Interactive learning site built with React for classical ciphers, transposition and RSA, with quizzes to test understanding.',
    image: p2,
    tags: ['React.js', 'Vite','Tailwind CSS','JavaScript'],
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
      'Cambodia tourism website built with React. Explore provinces, temples and cities, with a Phnom Penh explorer and detail pages for each place. Login and sign-up screens are a UI prototype only.',
    image: p3,
    tags: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS',],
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
    'Skincare e-commerce platform with a customer storefront, admin dashboard and staff POS. Role-based access (admin, staff, customer) is enforced with Firestore security rules. Demo with fake data and simulated payments.',
  image: p4,
  tags: ['React.js','Vite', 'Tailwind CSS', 'JavaScript', 'Firebase', 'Firestore',],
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
    'Responsive coffee shop website built with pure HTML, CSS and JavaScript. Includes light and dark mode, a filterable menu, a testimonial carousel and a gallery with lightbox. The contact form is a demo and does not send messages.',
  image: p5,
  tags: ['HTML', 'CSS', 'JavaScript'],
  links: [
    { label: 'Live demo', url: 'https://coffee-shop-five-ochre.vercel.app' },
    { label: 'Code', url: `${GH}/Coffee_Shop` },
  ],
},
]
