import barnabasImg from '../assets/projects/barnabas-dashboard.png'
import bookingImg from '../assets/projects/clinic-booking.png'

export const name = 'Raven De La Rosa'
export const pitch =
  'Student building web apps — clinic systems, fullstack Django/React, and desktop tools.'
export const email = 'delarosajohnraven@gmail.com'
export const githubUrl = 'https://github.com/JradIr'
export const linkedinUrl = 'https://www.linkedin.com/in/raven-de-la-rosa-b50050228'

export const projects = [
  {
    slug: 'barnabas',
    title: 'Barnabas Dental Clinic System',
    description:
      'Fullstack clinic system with patient booking, staff and admin dashboards, appointments, billing, and reports.',
    tags: ['React', 'Django', 'Vite', 'Tailwind'],
    image: barnabasImg,
    liveUrl: 'https://dental-clinic-delarosa.vercel.app',
    githubUrl: 'https://github.com/JradIr/dental-clinic-delarosa',
    comingSoon: false,
  },
  {
    slug: 'counsel-booking',
    title: 'Counsel Booking System',
    description:
      'Booking flow to pick a service, reserve a slot, and open a simple admin view for upcoming appointments.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: bookingImg,
    liveUrl: 'https://mama-s.vercel.app',
    githubUrl: 'https://github.com/JradIr/mama-s',
    comingSoon: false,
  },
  {
    slug: 'community',
    title: 'Community System',
    description:
      'A community platform I plan to build next — members, posts, and shared spaces. Details coming soon.',
    tags: ['Planned'],
    image: null,
    liveUrl: '',
    githubUrl: '',
    comingSoon: true,
  },
]
