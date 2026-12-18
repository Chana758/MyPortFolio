import frontendImg from '@/assets/certificates/frontend.webp'
import laravelImg from '@/assets/certificates/laravel.webp'
import htmlCssImg from '@/assets/certificates/html-css.webp'
import cppImg from '@/assets/certificates/cpp.webp'

/**
 * Education timeline (newest first).
 */
export const timeline = [
  {
    id: 'rupp-ite',
    title: 'Information Technology Engineering (ITE), Year 3',
    organization: 'Royal University of Phnom Penh (RUPP)',
    period: '2024 — Present',
    location: 'Phnom Penh, Cambodia',
    highlights: [
      'Coursework in web development, databases and algorithms',
      'Practicum: Smart Nexus LMS, a library system for a university library (team of 2)',
    ],
  },
  {
    id: 'high-school',
    title: 'High School Diploma, Grade A',
    organization: 'National High School Examination',
    period: '2024',
    location: 'Cambodia',
    highlights: [],
  },
]

/**
 * Certificates (newest first).
 * Only add `id` if that exact number is printed on the certificate.
 */
export const certificates = [
  {
    title: 'Basic / Advanced PHP, Ajax, Laravel & Project Courses',
    issuer: 'ETEC Center',
    year: 'January 2026',
    image: laravelImg,
    id: '000191056ETEC',
  },
  {
    title: '4th IT Scholarship Training Course: HTML, CSS, Bootstrap, JavaScript, React, Vue & Project',
    issuer: 'ETEC Center',
    year: 'November 2025',
    image: frontendImg,
    id: '000176209ETEC',
  },
  {
    title: 'HTML, CSS, Tailwind & Project Courses',
    issuer: 'ETEC Center',
    year: 'July 2025',
    image: htmlCssImg,
    id: '3021ETEC',
  },
  {
    title: 'Basic C++ / Class + Objects & Project Courses',
    issuer: 'ETEC Center',
    year: 'June 2025',
    image: cppImg,
    id: '2092ETEC',
  },
]