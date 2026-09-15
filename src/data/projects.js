export const name = 'Raven De La Rosa'
export const pitch =
  'Fullstack developer — React, Next.js, and Django. Clinic systems and a gym tracker, shipped live. Open to junior roles.'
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
    image: '/barnabasscreenshot.png',
    liveUrl: 'https://dental-clinic-delarosa.vercel.app',
    githubUrl: 'https://github.com/JradIr/dental-clinic-delarosa',
    comingSoon: false,
  },
  {
    slug: 'forge',
    title: 'Forge Workout Tracker',
    description:
      'Gym tracker with a weekly plan and a set table for today — log lifts, last weights, and PRs from your phone.',
    summary:
      'I built Forge so a training week is visible at a glance and today’s session is a set table, not a long form. You pick a split, edit the lifts, then log sets or mark the day done. Last weights prefill the next session; PRs and bodyweight live on Progress. The app is Next.js, React, and TypeScript, with Supabase auth and Postgres. It is live on Vercel.',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Vercel'],
    image: '/trackerscreenshot.png',
    liveUrl: 'https://forgedtrack.vercel.app',
    githubUrl: 'https://github.com/JradIr/workout',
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
    image: '/counselscreenshot.png',
    liveUrl: 'https://mama-s.vercel.app',
    githubUrl: 'https://github.com/JradIr/mama-s',
    comingSoon: false,
  },
]
