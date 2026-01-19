import { useState } from 'react'
import { upsertGuest } from '../lib/db.js'

export function GuestSignupModal({ open, onClose, onSaved }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  if (!open) return null

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modalHeader">
          <div>
            <h2 className="modalTitle">Quick signup</h2>
            <div className="muted">No email. Just enough for the booking.</div>
          </div>
          <button className="iconButton" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modalBody">
          <label className="field">
            <div className="label">Your name</div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sameer"
              autoFocus
            />
          </label>
          <label className="field">
            <div className="label">Phone (optional)</div>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 98xxxxxx12"
              inputMode="tel"
            />
          </label>
        </div>

        <div className="modalFooter">
          <button className="button secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="button"
            onClick={() => {
              const guest = upsertGuest({ name, phone })
              onSaved?.(guest)
              onClose?.()
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

