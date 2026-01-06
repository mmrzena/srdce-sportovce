export const services = [
  {
    slug: 'ekg-screening',
    title: 'EKG screening',
    description:
      'Klidové elektrokardiografické vyšetření zaměřené na detekci skrytých srdečních onemocnění',
    fullDescription:
      'Základní vyšetření srdce pomocí EKG, které odhalí případné arytmie, vodivostní poruchy nebo známky strukturálních změn srdce. Vyšetření je bezbolestné a trvá pouze několik minut.',
  },
  {
    slug: 'echokardiografie',
    title: 'Echokardiografie',
    description:
      'Ultrazvukové vyšetření srdce pro kompletní zhodnocení funkce a struktury srdečního svalu',
    fullDescription:
      'Podrobné ultrazvukové vyšetření srdce, které umožňuje posouzení velikosti srdečních komor, funkce chlopní a celkové kontraktility srdce. Klíčové vyšetření pro sportovce.',
  },
  {
    slug: 'zatezove-testovani',
    title: 'Zátěžové testování',
    description:
      'Ergometrické vyšetření srdce při fyzické zátěži pro posouzení výkonnosti a reakce srdce',
    fullDescription:
      'Vyšetření srdce na ergometru (rotoped) při postupně se zvyšující zátěži. Umožňuje posouzení reakce srdce na zátěž, detekci poruch rytmu a ischemické choroby srdeční.',
  },
  {
    slug: 'komplexni-vysetreni',
    title: 'Komplexní vyšetření',
    description:
      'Kompletní screeningové vyšetření zahrnující EKG, echokardiografii i zátěžový test',
    fullDescription:
      'Nejkompletnější vyšetření zahrnující všechny dostupné metody. Ideální pro profesionální sportovce nebo při prvním screeningu. Trvá přibližně 60-90 minut.',
  },
] as const

export type Service = (typeof services)[number]
