import { FeaturedProject } from '@/lib/types';

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'teledrive',
    name: 'TeleDrive',
    description:
      'Uses a private channel on your own Telegram account as a drive, with no server in between. Turn on encryption and files are sealed with AES-256-GCM before they leave your device. Runs on Android, Windows, Linux and macOS.',
    img: '/images/projects/teledrive.webp',
    stack: ['Kotlin', 'Compose Multiplatform', 'TDLib', 'AES-256-GCM'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/TeleDrive' },
    ],
  },
  {
    id: 'iconify',
    name: 'Iconify',
    description:
      "An open-source theming app for Android. It restyles the system UI with Runtime Resource Overlays and Xposed hooks, so there's no OEM firmware to repack, and it works across a lot of very different ROMs.",
    img: '/images/projects/iconify.webp',
    stack: ['Kotlin', 'Java', 'RRO', 'Shell'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Iconify' }],
  },
  {
    id: 'colorblendr',
    name: 'ColorBlendr',
    description:
      'Lets you control Material You colours on Android 12 and up. It talks to the system theming engine over AIDL through a privileged service, so a new palette applies live without a reboot.',
    img: '/images/projects/colorblendr.webp',
    stack: ['Kotlin', 'AIDL', 'Material You'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/ColorBlendr' },
    ],
  },
];
