import { useEffect, useMemo, useState } from 'react'
import { HallCard } from '../components/HallCard.jsx'
import { listHalls } from '../lib/db.js'

export function HomePage() {
  const [query, setQuery] = useState('')
  const [halls, setHalls] = useState([])

  useEffect(() => {
    setHalls(listHalls())
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return halls
    return halls.filter((h) => {
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q)
      )
    })
  }, [halls, query])

  return (
    <div className="page">
      <div className="hero">
        <div>
          <h1 className="h1">Book wedding & event halls online</h1>
          <div className="muted">
            Check availability on a calendar and book either <strong>Afternoon</strong> or{' '}
            <strong>Night</strong> (max 2 bookings/day per hall).
          </div>
        </div>
        <div className="heroCard">
          <div className="muted small">Search</div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="City / hall name / area"
          />
          <div className="muted small" style={{ marginTop: 10 }}>
            Admin login: <strong>admin / admin</strong>
          </div>
        </div>
      </div>

      <div className="grid">
        {filtered.map((h) => (
          <HallCard key={h.id} hall={h} />
        ))}
      </div>
    </div>
  )
}

