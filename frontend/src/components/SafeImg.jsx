import { useState } from 'react'

/* Tries each source in order; renders `fallback` if all fail. */
export default function SafeImg({ srcs, alt, fallback = null, ...rest }) {
  const [i, setI] = useState(0)
  if (i >= srcs.length) return fallback
  return <img src={srcs[i]} alt={alt} onError={() => setI(i + 1)} loading="lazy" {...rest} />
}
