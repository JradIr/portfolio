import barnabasImg from '../assets/projects/barnabas-dashboard.png'
import bookingImg from '../assets/projects/clinic-booking.png'
import clinicAiImg from '../assets/projects/clinic-ai-admin.png'
import inventoryImg from '../assets/projects/inventory-winforms.png'
import capstoneImg from '../assets/projects/capstone-login.png'

export const name = 'Raven De La Rosa'
export const pitch =
  'Student building web apps — clinic systems, fullstack Django/React, and desktop tools.'
export const email = 'delarosajohnraven@gmail.com'
export const githubUrl = 'https://github.com/JradIr'
export const linkedinUrl = 'https://www.linkedin.com/in/raven-de-la-rosa-b50050228'

export const projects = [
  {
    title: 'Barnabas Dental Clinic',
    description:
      'Fullstack clinic system with patient booking, staff and admin dashboards, appointments, billing, and reports.',
    tags: ['React', 'Django', 'Vite', 'Tailwind'],
    image: barnabasImg,
    liveUrl: '',
    githubUrl: 'https://github.com/JradIr/barnabas',
  },
  {
    title: 'Dental Clinic Booking',
    description:
      'Front-end booking page for Barnabas Dental Clinic: pick a service, reserve an appointment, and open a simple admin view.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: bookingImg,
    liveUrl: '',
    githubUrl: 'https://github.com/JradIr/dental-clinic',
  },
  {
    title: 'Clinic App (Gemini Practice)',
    description:
      'User and admin clinic app with appointments, payments, a waiting list, and AI suggestions for staff.',
    tags: ['React', 'Django', 'Gemini'],
    image: clinicAiImg,
    liveUrl: '',
    githubUrl: 'https://github.com/JradIr/gemini-practice',
  },
  {
    title: 'Inventory Management',
    description:
      'Group 2 desktop app for adding and removing products and suppliers. Built as a C# Windows Forms school project.',
    tags: ['C#', 'WinForms'],
    image: inventoryImg,
    liveUrl: '',
    githubUrl: 'https://github.com/JradIr/inventory-management',
  },
  {
    title: 'Capstone Files',
    description:
      'Capstone fullstack app with a React front end, Django API, and JWT login for protected routes.',
    tags: ['React', 'Django', 'JWT'],
    image: capstoneImg,
    liveUrl: '',
    githubUrl: 'https://github.com/JradIr/CapstoneFiles',
  },
]
