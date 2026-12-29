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
      'Open-source Android theming app. Runtime Resource Overlays and Xposed hooks restyle the system UI without repacking OEM firmware, across a very fragmented set of Android ROMs.',
    img: '/images/projects/iconify.webp',
    stack: ['Kotlin', 'Java', 'RRO', 'Shell'],
    links: [{ kind: 'github', href: 'https://github.com/Mahmud0808/Iconify' }],
  },
  {
    id: 'colorblendr',
    name: 'ColorBlendr',
    description:
      'Material You colour control for Android 12 and up. Drives the system theming engine over AIDL through a privileged service, so palette changes apply live without a reboot.',
    img: '/images/projects/colorblendr.webp',
    stack: ['Kotlin', 'AIDL', 'Material You'],
    links: [
      { kind: 'github', href: 'https://github.com/Mahmud0808/ColorBlendr' },
    ],
  },
];
