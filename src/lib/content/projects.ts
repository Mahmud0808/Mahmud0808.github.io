import { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'moncare',
    name: 'MonCare',
    description:
      'Social app for sharing how you feel, with a live group room, voice calls and riddles to play with friends. Comes with its own backend and admin panel.',
    year: 2026,
    img: '/images/projects/moncare.webp',
    platform: 'mobile',
    stack: [
      'Flutter',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'WebSocket',
      'React',
    ],
    links: [
      {
        kind: 'playstore',
        href: 'https://play.google.com/store/apps/details?id=com.mon_care',
      },
    ],
  },
  {
    id: 'xmorph-clock',
    name: 'XMorph Clock',
    description:
      'Replaces the Pixel lockscreen clock with animated faces you build yourself. Add weather, widgets and photos anywhere on the lockscreen.',
    year: 2026,
    img: '/images/projects/xmorph-clock.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Jetpack Compose', 'Xposed Framework', 'ML Kit'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/XMorphClock' },
    ],
  },
  {
    id: 'depthly',
    name: 'Depthly',
    description:
      'Live wallpaper with a depth effect. It cuts the subject out of your photo on the device and draws the clock behind them.',
    year: 2026,
    img: '/images/projects/depthly.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Jetpack Compose', 'ONNX Runtime', 'Room'],
    links: [
      {
        kind: 'playstore',
        href: 'https://play.google.com/store/apps/details?id=com.drdisagree.depthly',
      },
    ],
  },
  {
    id: 'thestral-vault',
    name: 'Thestral Vault',
    description:
      "Royalty ledger for a figure studio. Artists type a four-digit ID to see what they're owed, and admins log prints and settle balances.",
    year: 2026,
    img: '/images/projects/thestral-vault.webp',
    platform: 'web',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel'],
    links: [{ kind: 'live', href: 'https://thestral-vault.vercel.app' }],
  },
  {
    id: 'dev-cleaner',
    name: 'Dev Cleaner',
    description:
      'Desktop app that frees up disk space by clearing build output, caches and dependency folders. Nothing is deleted until you check it.',
    year: 2026,
    img: '/images/projects/devcleaner.webp',
    platform: 'other',
    stack: ['Electron', 'React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/DevCleaner' },
    ],
  },
  {
    id: 'fuel-me',
    name: 'Fuel Me',
    description:
      'A one-page donation site that looks like a street poster. Every payment method gets a copy button and a QR code.',
    year: 2026,
    img: '/images/projects/fuelme.webp',
    platform: 'web',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/FuelMe' },
      { kind: 'live', href: 'https://mahmud0808.github.io/FuelMe/' },
    ],
  },
  {
    id: 'nova-store-launch',
    name: 'Nova Store Launch',
    description:
      'SaaS for building online stores. Lay out a shop in a drag-and-drop editor and take local or international payments.',
    year: 2026,
    img: '/images/projects/nova-store-launch.webp',
    platform: 'web',
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Tailwind CSS',
      'Stripe',
      'Vitest',
    ],
    links: [],
  },
  {
    id: 'colorblendr-themes',
    name: 'ColorBlendr Themes',
    description:
      'Community theme registry for ColorBlendr. People submit and vote on themes, and each one is reviewed before it reaches the app.',
    year: 2026,
    img: '/images/projects/colorblendr-themes.webp',
    platform: 'web',
    stack: ['JavaScript', 'HTML', 'Cloudflare Workers', 'GitHub Actions'],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/Mahmud0808/ColorBlendr-Themes',
      },
      {
        kind: 'live',
        href: 'https://mahmud0808.github.io/ColorBlendr-Themes/',
      },
    ],
  },
  {
    id: 'mahmud-homoeo-hall',
    name: 'Mahmud Homoeo Hall',
    description:
      "Clinic management app for a homoeopathy practice. It keeps the daily book, expenses and staff, works offline and syncs when there's signal.",
    year: 2026,
    img: '/images/projects/mahmud-homoeo-hall.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Google Drive', 'Firebase'],
    links: [],
  },
  {
    id: 'appwise',
    name: 'Appwise',
    description:
      'Shows how much you use each installed app, so you can see which ones are worth keeping. Usage data stays on the device.',
    year: 2026,
    img: '/images/projects/appwise.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Jetpack Compose'],
    links: [
      {
        kind: 'playstore',
        href: 'https://play.google.com/store/apps/details?id=com.drdisagree.appwise',
      },
    ],
  },
  {
    id: 'lammah',
    name: 'Lammah',
    description:
      'Find events nearby, host your own and see who else is going, then stay in touch with people afterwards.',
    year: 2025,
    img: '/images/projects/lammah.webp',
    platform: 'mobile',
    stack: ['Flutter', 'Dart', 'Rest API', 'Firebase'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Lammah' }],
  },
  {
    id: 'family-arbore',
    name: 'Family Arbore',
    description:
      'A private social app for families. Join more than one, each with its own posts, chat, calls and family tree.',
    year: 2025,
    img: '/images/projects/family-arbore.webp',
    platform: 'mobile',
    stack: ['Flutter', 'Dart', 'Rest API', 'WebSocket'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/FamilyArbore' },
    ],
  },
  {
    id: 'mind-track',
    name: 'Mind Track',
    description:
      'Task tracker with categories, priorities, nested subtasks and reminders.',
    year: 2025,
    img: '/images/projects/mind-track.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'MySQL'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/MindTrack' },
    ],
  },
  {
    id: 'led-display',
    name: 'LED Display',
    description:
      'Digital signage controller for LED screens. It downloads videos as a server pushes their links and plays them on cue.',
    year: 2025,
    img: '/images/projects/digital-signage.webp',
    platform: 'mobile',
    stack: ['Java', 'Rest API', 'OkHttp', 'JavaScript', 'Node.js'],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/Mahmud0808/LEDDisplayController',
      },
    ],
  },
  {
    id: 'careerpath-plus',
    name: 'CareerPath+',
    description:
      'A job portal where people search listings, apply and contact employers from an Android app, backed by a Spring Boot API.',
    year: 2025,
    img: '/images/projects/career-path-plus.webp',
    platform: 'mobile',
    stack: ['Java', 'Spring Boot', 'Firebase', 'Neon Tech', 'PostgreSQL'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/CareerPathPlus' },
    ],
  },
  {
    id: 'ryda',
    name: 'Ryda',
    description:
      'Ride-hailing app in React Native, with live routing on Google Maps and payments through Stripe.',
    year: 2025,
    img: '/images/projects/ryda.webp',
    platform: 'mobile',
    stack: [
      'React Native',
      'Expo',
      'Maps API',
      'Clerk',
      'NativeWind',
      'Stripe',
    ],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Ryda' }],
  },
  {
    id: 'pixellauncher-enhanced',
    name: 'PixelLauncher Enhanced',
    description:
      "Xposed module that adds customisation options the stock Pixel Launcher doesn't have.",
    year: 2025,
    img: '/images/projects/plenhanced.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'XML', 'Xposed Framework'],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/Mahmud0808/PixelLauncherEnhanced',
      },
    ],
  },
  {
    id: 'truck-orbit',
    name: 'Truck Orbit',
    description:
      'Fleet tracker that shows the live GPS position of every truck you own. Driver accounts are managed in the same app.',
    year: 2025,
    img: '/images/projects/truck-orbit.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Firebase', 'Maps API'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/TruckOrbit' },
    ],
  },
  {
    id: 'exam-timer',
    name: 'Exam Timer',
    description:
      'Exam timer for the browser. It keeps counting if you refresh or close the tab.',
    year: 2024,
    img: '/images/projects/exam-timer.webp',
    platform: 'web',
    stack: ['Next.js', 'Tailwind CSS'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/ExamTimer' },
      { kind: 'live', href: 'https://quiktimer.vercel.app' },
    ],
  },
  {
    id: 'breakdown-assistance',
    name: 'Breakdown Assistance',
    description:
      'Roadside help for drivers. Request vehicle servicing and share your location with whoever is coming out.',
    year: 2024,
    img: '/images/projects/breakdown-assistance.webp',
    platform: 'mobile',
    stack: ['Java', 'Firebase', 'Maps API'],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/Mahmud0808/BreakdownAssistance',
      },
    ],
  },
  {
    id: 'nexutalk',
    name: 'NexuTalk',
    description:
      'Real-time chat app with one-to-one and group conversations, image sharing and online status.',
    year: 2024,
    img: '/images/projects/nexutalk.webp',
    platform: 'web',
    stack: [
      'Next.js',
      'NextAuth.js',
      'MongoDB',
      'Tailwind CSS',
      'Prisma',
      'Pusher',
    ],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/NexuTalk' },
      { kind: 'live', href: 'https://nexutalk.vercel.app/' },
    ],
  },
  {
    id: 'mernauth',
    name: 'MernAuth',
    description:
      'Starter template for MERN auth. Sign-up and login already work, with the JWT stored in cookies.',
    year: 2024,
    img: '/images/projects/mern-auth.webp',
    platform: 'web',
    stack: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Tailwind CSS',
      'Firebase',
    ],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/MernAuth' },
      { kind: 'live', href: 'https://mernauth-mwjp.onrender.com/' },
    ],
  },
  {
    id: 'melodify',
    name: 'Melodify',
    description:
      'A simple music player in Flutter. Browse your library, queue a track and control playback.',
    year: 2024,
    img: '/images/projects/melodify.webp',
    platform: 'mobile',
    stack: ['Flutter', 'Dart', 'Music Player'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Melodify' }],
  },
  {
    id: 'resumeai',
    name: 'ResumeAI',
    description:
      'Write, edit and share a resume, with Gemini drafting the parts nobody enjoys writing. Each resume gets its own link.',
    year: 2024,
    img: '/images/projects/resume-ai.webp',
    platform: 'web',
    stack: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Clerk', 'Gemini API'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/ResumeAI' },
      { kind: 'live', href: 'https://resume-ai-app.vercel.app/' },
    ],
  },
  {
    id: 'quanta-bank',
    name: 'Quanta Bank',
    description:
      'Banking dashboard for viewing linked accounts, watching balances update in real time and moving money between them.',
    year: 2024,
    img: '/images/projects/quanta-bank.webp',
    platform: 'web',
    stack: ['Next.js', 'Tailwind CSS', 'Clerk', 'Appwrite', 'Sentry'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/QuantaBank' },
    ],
  },
  {
    id: 'quirklr',
    name: 'Quirklr',
    description:
      'Social app in the style of Threads. Post, reply, join communities and set up a profile.',
    year: 2024,
    img: '/images/projects/quirklr.webp',
    platform: 'web',
    stack: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Clerk'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/Quirklr' },
      { kind: 'live', href: 'https://quirklrapp.vercel.app/' },
    ],
  },
  {
    id: 'nexara-cart',
    name: 'Nexara Cart',
    description:
      'Online store with a Flutter shopping app, a Node.js backend, and an admin panel for products, stock and orders.',
    year: 2024,
    img: '/images/projects/nexara-cart.webp',
    platform: 'mobile',
    stack: ['Flutter', 'Dart', 'Node.js'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/NexaraCart' },
    ],
  },
  {
    id: 'lumi-weather',
    name: 'Lumi Weather',
    description:
      'A small weather app that shows the current conditions on a single screen.',
    year: 2024,
    img: '/images/projects/lumi-weather.webp',
    platform: 'mobile',
    stack: ['Flutter', 'Dart'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/LumiWeather' },
    ],
  },
  {
    id: 'tg-join-bot',
    name: 'TG Join Bot',
    description:
      'Telegram bot that approves or rejects group join requests based on the device model a user reports.',
    year: 2024,
    img: '/images/projects/tg-join-bot.webp',
    platform: 'other',
    stack: ['Kotlin', 'Telegram', 'Bot'],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/Mahmud0808/TelegramJoinRequestVerifier',
      },
    ],
  },
  {
    id: 'uniride',
    name: 'UniRide',
    description:
      'Campus transport app for students and drivers, with bus schedules, route maps, live tracking and messaging.',
    year: 2024,
    img: '/images/projects/uniride.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Firebase', 'Maps API', 'Gemini API'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/UniRide' }],
  },
  {
    id: 'conversa',
    name: 'Conversa',
    description:
      'Native Android app for chatting with Gemini. Ask it something and keep the conversation going.',
    year: 2024,
    img: '/images/projects/conversa.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Gemini API'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Conversa' }],
  },
  {
    id: 'rushly',
    name: 'Rushly',
    description:
      'Shopping app for Android where you browse the catalogue, fill a cart and check out.',
    year: 2024,
    img: '/images/projects/rushly.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'Firebase'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Rushly' }],
  },
  {
    id: 'thunderdex',
    name: 'ThunderDex',
    description:
      'Reference app for War Thunder players. Look up vehicle stats and game data mid-match without opening a wiki tab.',
    year: 2024,
    img: '/images/projects/war-thunder-wiki.webp',
    platform: 'mobile',
    stack: ['Java', 'HTML', 'War Thunder'],
    links: [
      {
        kind: 'playstore',
        href: 'https://play.google.com/store/apps/details?id=io.hifii.wiki',
      },
    ],
  },
  {
    id: 'remilab',
    name: 'RemiLab',
    description:
      "System preference manager for custom ROM developers. It sets up and toggles settings the platform doesn't expose.",
    year: 2024,
    img: '/images/projects/remilab.webp',
    platform: 'mobile',
    stack: ['Java', 'Shell Script', 'Preference Manager'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/RemiLab' }],
  },
  {
    id: 'sonix-spectrum',
    name: 'Sonix Spectrum',
    description:
      'Tuning tool for custom kernel developers. It switches performance profiles and applies tweaks with nothing to flash.',
    year: 2024,
    img: '/images/projects/sonix-spectrum.webp',
    platform: 'mobile',
    stack: ['Java', 'Shell Script', 'Kernel Manager'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/Sonix-Spectrum' },
    ],
  },
  {
    id: 'sheguard',
    name: 'SheGuard',
    description:
      'Personal safety app for women. One press sends your location to contacts you chose, and emergency services are one tap away.',
    year: 2023,
    img: '/images/projects/sheguard.webp',
    platform: 'mobile',
    stack: ['Java', 'Firebase'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/SheGuard' }],
  },
  {
    id: 'musicplayer',
    name: 'MusicPlayer',
    description:
      'Web music player for phones and desktops, written in plain HTML, CSS and JavaScript.',
    year: 2023,
    img: '/images/projects/music-player.webp',
    platform: 'web',
    stack: ['HTML', 'CSS', 'JavaScript', 'Music Player'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/MusicPlayer' },
      { kind: 'live', href: 'https://mahmud0808.github.io/MusicPlayer' },
    ],
  },
  {
    id: 'quizmania',
    name: 'QuizMania',
    description:
      'Browser quiz game with multiple-choice rounds, a running score and a result at the end.',
    year: 2023,
    img: '/images/projects/quiz-mania.webp',
    platform: 'web',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/QuizMania' },
      { kind: 'live', href: 'https://mahmud0808.github.io/QuizMania' },
    ],
  },
  {
    id: 'fras',
    name: 'FRAS',
    description:
      'Attendance system that recognises faces from a camera feed and marks people present, with an admin panel for the records.',
    year: 2022,
    img: '/images/projects/fras.webp',
    platform: 'web',
    stack: ['Python', 'Flask', 'Image Processing'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/FRAS' }],
  },
  {
    id: 'gadgets',
    name: 'Gadgets',
    description:
      "Static product page for gadgets. It was an early layout and CSS exercise, and I've left it as I built it.",
    year: 2022,
    img: '/images/projects/gadgets.webp',
    platform: 'web',
    stack: ['HTML', 'CSS'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/Gadgets' },
      { kind: 'live', href: 'https://mahmud0808.github.io/Gadgets' },
    ],
  },
  {
    id: 'another-theme',
    name: 'Another Theme',
    description:
      'Substratum theme for Android with several icon sets that restyle the system UI and other apps.',
    year: 2022,
    img: '/images/projects/another-theme.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'XML', 'Substratum'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/AnotherTheme' },
      { kind: 'live', href: 'https://www.pling.com/p/1732643' },
    ],
  },
  {
    id: 'pink-bean-monet',
    name: 'Pink Bean (Monet)',
    description:
      "Notification icon theme for Android that takes its colours from the system's Monet palette.",
    year: 2022,
    img: '/images/projects/pink-bean-monet.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'XML', 'Substratum'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/PinkBeanMonet' },
      { kind: 'live', href: 'https://www.pling.com/p/1732643' },
    ],
  },
  {
    id: 'pink-bean',
    name: 'Pink Bean',
    description:
      "Substratum theme that replaces Android's status bar notification icons with a custom set.",
    year: 2022,
    img: '/images/projects/pink-bean.webp',
    platform: 'mobile',
    stack: ['Kotlin', 'XML', 'Substratum'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/PinkBean' },
      { kind: 'live', href: 'https://www.pling.com/p/1732643' },
    ],
  },
  {
    id: 'overlay-builder',
    name: 'Overlay Builder',
    description:
      "GitHub Actions pipeline that compiles Android theme overlays on every push, so you don't have to build them by hand.",
    year: 2021,
    img: '/images/projects/overlay-builder.webp',
    platform: 'mobile',
    stack: ['GitHub Actions', 'Shell Script'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/OverlayBuilder' },
    ],
  },
  {
    id: 'to-do-list',
    name: 'To-Do List',
    description:
      'To-do list with user accounts, so your list is still there after you close the tab.',
    year: 2021,
    img: '/images/projects/todo-list.webp',
    platform: 'web',
    stack: ['HTML', 'CSS', 'PHP', 'MySQL'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/ToDoList' }],
  },
];
