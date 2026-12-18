/**
- Personal info used by Hero, About and Contact.
- Social links are optional: any link left out is hidden automatically.
 */
export const profile = {
  name: 'Sam Channa',
  role: 'Full-Stack Developer',
  tagline:
    'Third-year IT Engineering student at RUPP. I build and deploy full-stack web apps with Vue.js, React, Laravel and PostgreSQL, and I am looking for a part-time internship.',
  location: 'Phnom Penh, Cambodia',
  email: 'csam26176@gmail.com',
  github: 'https://github.com/Chana758',
  telegram: 'https://t.me/CHANNA_SM',
  linkedin: 'https://www.linkedin.com/in/sam-channa-9416b644a',
  resumeUrl: '/Sam_Channa_CV.pdf',
}

export const about = {
  headline: 'About me',
  // Each paragraph says something the rest of the page does not:
  // why I build, how I work, what I want next. Stack and school are in Hero, Skills and Education.
  paragraphs: [
    'I like building software that solves a real problem. For my practicum, my teammate and I built Smart Nexus, a library system that replaces paper loan books and cash fines: staff scan a card instead of writing, fines add up by themselves, and members pay by KHQR.',
    'I take a project from the database to the live site: design the tables, build the API, build the screens, write tests and deploy. When something breaks only in production, I find out why. Once, a login form disappeared online because of a single "@" in a translation file.',
    'I am looking for a part-time internship where I can work in a team, get my code reviewed and learn how real products are built.',
  ],
  // Numbers only: what can be counted and checked on this page
  highlights: [
    { value: '3', label: 'Full-stack apps live online' },
    { value: '8', label: 'Projects completed' },
    { value: '4', label: 'Certificates from ETEC Center' },
    { value: '8–12 AM', label: 'Available for a part-time internship' },
  ],
}

export const contact = {
  headline: 'Get in touch',
  description: 'I am open to internships and collaboration. Send a message or contact me directly.',
  formEndpoint: 'https://api.web3forms.com/submit',
  accessKey: '28c40046-dcf8-448f-a7b3-a06d2821f883',
  formFields: [
    { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name', required: true },
    { id: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
    { id: 'subject', label: 'Subject', type: 'text', placeholder: 'e.g. Job opportunity, Question, or Collaboration', required: true },
    { id: 'message', label: 'Message', type: 'textarea', placeholder: 'How can I help?', required: true },
  ],
}