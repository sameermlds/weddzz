import { getKeys, load, save } from './storage.js'

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`
}

export const SLOT = {
  AFTERNOON: 'afternoon',
  NIGHT: 'night',
}

export const SLOT_LABEL = {
  [SLOT.AFTERNOON]: 'Afternoon',
  [SLOT.NIGHT]: 'Night',
}

export function ensureSeedData() {
  const KEY = getKeys()
  const halls = load(KEY.HALLS, null)
  const bookings = load(KEY.BOOKINGS, null)
  if (Array.isArray(halls) && Array.isArray(bookings)) return

  const seedHalls = [
    {
      id: uid('hall'),
      name: 'Royal Orchid Banquet',
      city: 'Mumbai',
      address: 'Andheri East, Mumbai',
      priceAfternoon: 75000,
      priceNight: 95000,
      capacity: 400,
      imageUrl:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=60',
      description:
        'Premium indoor banquet with modern lighting, stage, and dedicated parking.',
    },
    {
      id: uid('hall'),
      name: 'Gardenia Lawns',
      city: 'Pune',
      address: 'Baner, Pune',
      priceAfternoon: 60000,
      priceNight: 80000,
      capacity: 600,
      imageUrl:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=60',
      description:
        'Open-air lawns perfect for weddings, receptions, and family gatherings.',
    },
    {
      id: uid('hall'),
      name: 'Pearl Convention Hall',
      city: 'Delhi',
      address: 'Dwarka, Delhi',
      priceAfternoon: 90000,
      priceNight: 120000,
      capacity: 700,
      imageUrl:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=60',
      description:
        'Large convention hall with in-house catering and event coordination.',
    },
  ]

  save(KEY.HALLS, seedHalls)
  save(KEY.BOOKINGS, [])
}

export function listHalls() {
  ensureSeedData()
  return load(getKeys().HALLS, [])
}

export function getHallById(hallId) {
  return listHalls().find((h) => h.id === hallId) ?? null
}

export function addHall(input) {
  const KEY = getKeys()
  const halls = listHalls()
  const hall = { id: uid('hall'), ...input }
  save(KEY.HALLS, [hall, ...halls])
  return hall
}

export function listBookings() {
  ensureSeedData()
  return load(getKeys().BOOKINGS, [])
}

export function listBookingsForHall(hallId) {
  return listBookings().filter((b) => b.hallId === hallId)
}

export function listBookingsForGuest(guestId) {
  return listBookings().filter((b) => b.guestId === guestId)
}

export function isSlotBooked({ hallId, dateISO, slot }) {
  return listBookings().some(
    (b) => b.hallId === hallId && b.dateISO === dateISO && b.slot === slot && b.status === 'booked',
  )
}

export function createBooking({ hallId, guest, dateISO, slot }) {
  const KEY = getKeys()
  const bookings = listBookings()

  if (isSlotBooked({ hallId, dateISO, slot })) {
    throw new Error('This slot is already booked.')
  }

  const booking = {
    id: uid('bk'),
    hallId,
    guestId: guest.id,
    guestName: guest.name,
    guestPhone: guest.phone,
    dateISO,
    slot,
    status: 'booked',
    createdAt: new Date().toISOString(),
  }

  save(KEY.BOOKINGS, [booking, ...bookings])
  return booking
}

export function cancelBooking(bookingId) {
  const KEY = getKeys()
  const bookings = listBookings()
  const next = bookings.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
  save(KEY.BOOKINGS, next)
}

export function getGuest() {
  return load(getKeys().GUEST, null)
}

export function upsertGuest({ name, phone }) {
  const KEY = getKeys()
  const existing = getGuest()
  const guest = {
    id: existing?.id ?? uid('guest'),
    name: name?.trim() || 'Guest',
    phone: phone?.trim() || '',
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  }
  save(KEY.GUEST, guest)
  return guest
}

export function logoutGuest() {
  localStorage.removeItem(getKeys().GUEST)
}

export function isAdminAuthed() {
  const s = load(getKeys().ADMIN, null)
  return Boolean(s?.authed)
}

export function adminLogin({ username, password }) {
  const ok = username === 'admin' && password === 'admin'
  if (ok) save(getKeys().ADMIN, { authed: true, at: new Date().toISOString() })
  return ok
}

export function adminLogout() {
  localStorage.removeItem(getKeys().ADMIN)
}

