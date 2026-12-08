export default function Icon({ name, size = 18 }) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'search') {
    return (
      <svg {...sharedProps}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    )
  }

  if (name === 'phone') {
    return (
      <svg {...sharedProps}>
        <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z" />
      </svg>
    )
  }

  if (name === 'plus') {
    return (
      <svg {...sharedProps}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    )
  }

  if (name === 'edit') {
    return (
      <svg {...sharedProps}>
        <path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
      </svg>
    )
  }

  return (
    <svg {...sharedProps}>
      <path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" />
    </svg>
  )
}
