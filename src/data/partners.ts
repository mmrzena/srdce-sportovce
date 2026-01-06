export const partners = [
  {
    name: 'SK Slavia Praha',
    logo: '/logos/slavia.svg',
  },
  {
    name: 'SC Xaverov',
    logo: '/logos/xaverov.svg',
  },
  {
    name: 'ABC Braník',
    logo: '/logos/branik.svg',
  },
  {
    name: 'MFK Karviná',
    logo: '/logos/karvina.svg',
  },
] as const

export type Partner = (typeof partners)[number]
