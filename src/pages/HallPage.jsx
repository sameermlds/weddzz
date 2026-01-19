import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CalendarMonth } from '../components/CalendarMonth.jsx'
import { GuestSignupModal } from '../components/GuestSignupModal.jsx'
import { addMonths, toISODate } from '../lib/date.js'
import { createBooking, getGuest, getHallById, isSlotBooked, SLOT_LABEL } from '../lib/db.js'

export function HallPage() {
  const { hallId } = useParams()
  const navigate = useNavigate()
  const hall = useMemo(() => getHallById(hallId), [hallId])
  const [month, setMonth] = useState(() => new Date())
  const [signupOpen, setSignupOpen] = useState(false)
  const [toast, setToast] = useState(null)

  if (!hall) {
    return (
      <div className="page">
        <div className="card">
          Hall not found. <Link to="/">Back to halls</Link>
        </div>
      </div>
    )
  }

  const getSlotStatus = (dateObj, slot) => {
    const dateISO = toISODate(dateObj)
    return isSlotBooked({ hallId: hall.id, dateISO, slot }) ? 'booked' : 'available'
  }

  const onPick = (dateObj, slot) => {
    const dateISO = toISODate(dateObj)
    const guest = getGuest()
    if (!guest) {
      setSignupOpen(true)
      setToast(`Signup required to book ${SLOT_LABEL[slot]} on ${dateISO}`)
      return
    }
    try {
      createBooking({ hallId: hall.id, guest, dateISO, slot })
      setToast(`Booked ${SLOT_LABEL[slot]} on ${dateISO}.`)
      navigate('/my-bookings')
    } catch (e) {
      setToast(e?.message || 'Failed to book.')
    }
  }

  return (
    <div className="page">
      <div className="hallHeader">
        <div className="hallHeaderImageWrap">
          <img className="hallHeaderImage" src={hall.imageUrl} alt={hall.name} />
        </div>
        <div className="hallHeaderInfo">
          <div className="muted">
            {hall.city} • {hall.address}
          </div>
          <h1 className="h1">{hall.name}</h1>
          <div className="muted">{hall.description}</div>
          <div className="metaRow">
            <span className="badge">{hall.capacity} guests</span>
            <span className="badge subtle">Afternoon ₹{hall.priceAfternoon.toLocaleString()}</span>
            <span className="badge subtle">Night ₹{hall.priceNight.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}

      <div className="card">
        <div className="calendarControls">
          <button className="button secondary" onClick={() => setMonth((m) => addMonths(m, -1))}>
            Prev
          </button>
          <div className="muted">Tap an available slot to book</div>
          <button className="button secondary" onClick={() => setMonth((m) => addMonths(m, 1))}>
            Next
          </button>
        </div>

        <CalendarMonth monthDate={month} getSlotStatus={getSlotStatus} onPick={onPick} />
      </div>

      <GuestSignupModal
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        onSaved={() => setToast('Signed in. Now pick your slot again to book.')}
      />
    </div>
  )
}

