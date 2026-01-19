import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { adminLogout, getGuest, isAdminAuthed, logoutGuest } from '../lib/db.js'
import { useEffect, useMemo, useState } from 'react'

function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Layout() {
  const navigate = useNavigate()
  const [tick, setTick] = useState(0)

  // localStorage-only app: simplest way to keep header state correct after actions
  useEffect(() => {
    const onStorage = () => setTick((t) => t + 1)
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const guest = useMemo(() => {
    void tick
    return getGuest()
  }, [tick])

  const adminAuthed = useMemo(() => {
    void tick
    return isAdminAuthed()
  }, [tick])

  return (
    <div className="appShell">
      <header className="topbar">
        <div className="topbarInner">
          <Link to="/" className="brand">
            Weddz
          </Link>

          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => cx('navLink', isActive && 'active')}>
              Halls
            </NavLink>
            <NavLink
              to="/my-bookings"
              className={({ isActive }) => cx('navLink', isActive && 'active')}
            >
              My bookings
            </NavLink>
            <NavLink
              to={adminAuthed ? '/admin/dashboard' : '/admin/login'}
              className={({ isActive }) => cx('navLink', isActive && 'active')}
            >
              Admin
            </NavLink>
          </nav>

          <div className="rightMeta">
            {guest ? (
              <div className="pill">
                <span className="muted">Signed in as</span> <strong>{guest.name}</strong>
                <button
                  className="linkButton"
                  onClick={() => {
                    logoutGuest()
                    setTick((t) => t + 1)
                    navigate('/')
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pill">
                <span className="muted">Guest mode</span>
              </div>
            )}

            {adminAuthed ? (
              <button
                className="button secondary"
                onClick={() => {
                  adminLogout()
                  setTick((t) => t + 1)
                  navigate('/admin/login')
                }}
              >
                Admin logout
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footerInner">
          Prototype: bookings are stored in your browser (localStorage).
        </div>
      </footer>
    </div>
  )
}

