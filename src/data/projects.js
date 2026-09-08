import barnabasImg from '../assets/projects/barnabas-dashboard.png'
import bookingImg from '../assets/projects/clinic-booking.png'

export const name = 'Raven De La Rosa'
export const pitch =
  'Fullstack developer — React, Django, and shipped clinic apps. Open to junior roles.'
export const email = 'delarosajohnraven@gmail.com'
export const githubUrl = 'https://github.com/JradIr'
export const linkedinUrl = 'https://www.linkedin.com/in/raven-de-la-rosa-b50050228'

export const projects = [
  {
    slug: 'barnabas',
    title: 'Barnabas Dental Clinic System',
    description:
      'Fullstack clinic app: patient booking, staff and admin dashboards, appointments, billing, and reports.',
    summary:
      'I designed and built a clinic system covering the front desk and admin side — booking, appointments, billing, and reports. The UI is React and Vite; the API is Django. It is live on Vercel, with the code on GitHub.',
    tags: ['React', 'Django', 'Vite', 'Tailwind', 'Vercel'],
    image: barnabasImg,
    liveUrl: 'https://dental-clinic-delarosa.vercel.app',
    githubUrl: 'https://github.com/JradIr/dental-clinic-delarosa',
    comingSoon: false,
  },
  {
    slug: 'counsel-booking',
    title: 'Counsel Booking System',
    description:
      'Counseling appointment site: pick a service, book a slot, and review upcoming visits in a simple admin view.',
    summary:
      'I built a focused booking flow for counseling appointments. Visitors choose a service and reserve a time; staff can see upcoming slots. It is HTML, CSS, and JavaScript, deployed on Vercel.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    image: bookingImg,
    liveUrl: 'https://mama-s.vercel.app',
    githubUrl: 'https://github.com/JradIr/mama-s',
    comingSoon: false,
  },
]
