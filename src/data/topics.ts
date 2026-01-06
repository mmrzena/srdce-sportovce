export const TOPIC = {
  OBJEDNANI: 'objednani',
  DOTAZ: 'dotaz',
  OTHER: 'ostatni',
} as const

export const TOPIC_OPTIONS = [
  { value: TOPIC.OBJEDNANI, label: 'Objednání vyšetření' },
  { value: TOPIC.DOTAZ, label: 'Dotaz' },
  { value: TOPIC.OTHER, label: 'Ostatní' },
] as const
