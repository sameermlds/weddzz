import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { addHall, cancelBooking, getHallById, isAdminAuthed, listBookings, listHalls } from '../lib/db.js'

export function AdminDashboardPage() {
  const navigate = useNavigate()
  const [tick, setTick] = useState(0)
  const [tab, setTab] = useState('bookings') // bookings | halls | add

  useEffect(() => {
    if (!isAdminAuthed()) navigate('/admin/login', { replace: true })
  }, [navigate])

  const halls = useMemo(() => {
    void tick
    return listHalls()
  }, [tick])

  const bookings = useMemo(() => {
    void tick
    return listBookings()
  }, [tick])

  const [newHall, setNewHall] = useState({
    name: '',
    city: '',
    address: '',
    capacity: 300,
    priceAfternoon: 60000,
    priceNight: 80000,
    imageUrl:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=60',
    description: 'New hall description...',
  })

  return (
    <div className="page">
      <div className="pageHeader">
        <div>
          <h1 className="h1">Admin dashboard</h1>
          <div className="muted">Manage halls and bookings.</div>
        </div>
        <Link className="button secondary" to="/">
          View site
        </Link>
      </div>

      <div className="tabs">
        <button className={tab === 'bookings' ? 'tab active' : 'tab'} onClick={() => setTab('bookings')}>
          Bookings
        </button>
        <button className={tab === 'halls' ? 'tab active' : 'tab'} onClick={() => setTab('halls')}>
          Halls
        </button>
        <button className={tab === 'add' ? 'tab active' : 'tab'} onClick={() => setTab('add')}>
          Add hall
        </button>
      </div>

      {tab === 'bookings' ? (
        <div className="stack">
          {bookings.length === 0 ? (
            <div className="card">No bookings yet.</div>
          ) : (
            bookings.map((b) => {
              const hall = getHallById(b.hallId)
              return (
                <div key={b.id} className="card bookingCard">
                  <div>
                    <div className="h3">{hall?.name ?? 'Unknown hall'}</div>
                    <div className="muted">
                      {b.dateISO} • {b.slot} • <strong>{b.guestName}</strong>
                      {b.guestPhone ? ` • ${b.guestPhone}` : ''}
                    </div>
                  </div>
                  <div className="right">
                    <span className={b.status === 'cancelled' ? 'badge danger' : 'badge success'}>
                      {b.status}
                    </span>
                    <button
                      className="button danger"
                      disabled={b.status === 'cancelled'}
                      onClick={() => {
                        cancelBooking(b.id)
                        setTick((t) => t + 1)
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      ) : null}

      {tab === 'halls' ? (
        <div className="stack">
          {halls.map((h) => (
            <div key={h.id} className="card bookingCard">
              <div>
                <div className="h3">{h.name}</div>
                <div className="muted">
                  {h.city} • {h.address} • {h.capacity} guests
                </div>
              </div>
              <div className="right">
                <Link className="button secondary" to={`/hall/${h.id}`}>
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === 'add' ? (
        <div className="card">
          <h2 className="h2">Add a hall</h2>
          <div className="grid2">
            <label className="field">
              <div className="label">Name</div>
              <input value={newHall.name} onChange={(e) => setNewHall((s) => ({ ...s, name: e.target.value }))} />
            </label>
            <label className="field">
              <div className="label">City</div>
              <input value={newHall.city} onChange={(e) => setNewHall((s) => ({ ...s, city: e.target.value }))} />
            </label>
            <label className="field">
              <div className="label">Address</div>
              <input value={newHall.address} onChange={(e) => setNewHall((s) => ({ ...s, address: e.target.value }))} />
            </label>
            <label className="field">
              <div className="label">Capacity</div>
              <input
                type="number"
                value={newHall.capacity}
                onChange={(e) => setNewHall((s) => ({ ...s, capacity: Number(e.target.value) }))}
              />
            </label>
            <label className="field">
              <div className="label">Afternoon price</div>
              <input
                type="number"
                value={newHall.priceAfternoon}
                onChange={(e) => setNewHall((s) => ({ ...s, priceAfternoon: Number(e.target.value) }))}
              />
            </label>
            <label className="field">
              <div className="label">Night price</div>
              <input
                type="number"
                value={newHall.priceNight}
                onChange={(e) => setNewHall((s) => ({ ...s, priceNight: Number(e.target.value) }))}
              />
            </label>
            <label className="field" style={{ gridColumn: '1 / -1' }}>
              <div className="label">Image URL</div>
              <input value={newHall.imageUrl} onChange={(e) => setNewHall((s) => ({ ...s, imageUrl: e.target.value }))} />
            </label>
            <label className="field" style={{ gridColumn: '1 / -1' }}>
              <div className="label">Description</div>
              <textarea
                value={newHall.description}
                onChange={(e) => setNewHall((s) => ({ ...s, description: e.target.value }))}
                rows={3}
              />
            </label>
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <button
              className="button"
              onClick={() => {
                if (!newHall.name.trim()) return
                addHall({
                  ...newHall,
                  name: newHall.name.trim(),
                  city: newHall.city.trim(),
                  address: newHall.address.trim(),
                })
                setTick((t) => t + 1)
                setTab('halls')
              }}
            >
              Save hall
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

