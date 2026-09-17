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
      'Capstone group project. Fullstack work on a clinic app: patient booking, staff and admin dashboards, appointments, billing, and reports.',
    summary:
      'Built with a capstone team, not as a solo project. Fullstack contribution covers the front desk and admin side — booking, appointments, billing, and reports. React and Vite on the UI; Django for the API. Live on Vercel, with source on GitHub.',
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
      'Gym tracker with a weekly plan and a set table for today — log lifts, last weights, and PRs from a phone.',
    summary:
      'Forge makes a training week visible at a glance and turns today’s session into a set table, not a long form. Pick a split, edit the lifts, then log sets or mark the day done. Last weights prefill the next session; PRs and bodyweight live on Progress. Next.js, React, and TypeScript, with Supabase auth and Postgres. Live on Vercel.',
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
      'Focused booking flow for counseling appointments. Visitors choose a service and reserve a time; staff can see upcoming slots. HTML, CSS, and JavaScript, deployed on Vercel.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    image: '/counselscreenshot.png',
    liveUrl: 'https://mama-s.vercel.app',
    githubUrl: 'https://github.com/JradIr/mama-s',
    comingSoon: false,
  },
  {
    slug: 'calculator',
    title: 'Calculator',
    description:
      'Simple in-browser calculator for add, subtract, multiply, and divide — open it on this site.',
    summary:
      'A compact calculator built in React: digits, decimals, four operations, and keyboard input. Runs as a page on this portfolio.',
    tags: ['React', 'JavaScript', 'Vite'],
    thumb: 'calculator',
    appUrl: '/calculator',
    appLabel: 'Open calculator',
    comingSoon: false,
  },
  {
    slug: 'snake',
    title: 'Snake',
    description:
      'Classic snake in the browser — eat, grow, and avoid the walls. Play it on this site.',
    summary:
      'A small Snake game in React: arrow keys, WASD, swipe, and an on-screen pad. Score and best score stay in the browser. Runs as a page on this portfolio.',
    tags: ['React', 'JavaScript', 'Vite'],
    thumb: 'snake',
    appUrl: '/snake',
    appLabel: 'Play',
    comingSoon: false,
  },
]
