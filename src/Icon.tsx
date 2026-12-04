const paths = {
  'arrow-up-right': 'M7 17 17 7M7 7h10v10',
  'arrow-up': 'M12 19V5m-7 7 7-7 7 7',
  'arrow-down': 'M12 5v14m-7-7 7 7 7-7',
  'arrow-left': 'M19 12H5m7-7-7 7 7 7',
  'arrow-right': 'M5 12h14m-7-7 7 7-7 7',
  close: 'm6 6 12 12M6 18 18 6',
} as const

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="icon" viewBox="0 0 24 24" width="20" height="20"
    fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={paths[name]} />
  </svg>
}
