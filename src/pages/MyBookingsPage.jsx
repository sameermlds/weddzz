import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getGuest, getHallById, listBookingsForGuest, SLOT_LABEL } from '../lib/db.js'

export function MyBookingsPage() {
  const [tick, setTick] = useState(0)

  const guest = useMemo(() => {
    void tick
    return getGuest()
  }, [tick])

  const bookings = useMemo(() => {
    void tick
    if (!guest) return []
    return listBookingsForGuest(guest.id)
  }, [guest, tick])

  if (!guest) {
    return (
      <div className="page">
        <div className="card">
          <h2 className="h2">My bookings</h2>
          <div className="muted">You’re not signed in yet. Make any booking to auto-create a guest.</div>
          <div style={{ marginTop: 12 }}>
            <Link className="button" to="/">
              Browse halls
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="pageHeader">
        <div>
          <h1 className="h1">My bookings</h1>
          <div className="muted">
            Guest: <strong>{guest.name}</strong> {guest.phone ? `• ${guest.phone}` : ''}
          </div>
        </div>
        <Link className="button secondary" to="/">
          Book another hall
        </Link>
      </div>

      <div className="stack">
        {bookings.length === 0 ? (
          <div className="card">
            No bookings yet. <Link to="/">Browse halls</Link>.
          </div>
        ) : (
          bookings.map((b) => {
            const hall = getHallById(b.hallId)
            return (
              <div key={b.id} className="card bookingCard">
                <div>
                  <div className="muted small">Hall</div>
                  <div className="h3">{hall?.name ?? 'Unknown hall'}</div>
                  <div className="muted">
                    {b.dateISO} • {SLOT_LABEL[b.slot]}
                  </div>
                </div>
                <div className="right">
                  <span className={b.status === 'cancelled' ? 'badge danger' : 'badge success'}>
                    {b.status}
                  </span>
                  <Link className="button secondary" to={hall ? `/hall/${hall.id}` : '/'}>
                    View hall
                  </Link>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

