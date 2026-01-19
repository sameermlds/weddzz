import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminLogin, isAdminAuthed } from '../lib/db.js'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin')
  const [err, setErr] = useState(null)

  useEffect(() => {
    if (isAdminAuthed()) navigate('/admin/dashboard', { replace: true })
  }, [navigate])

  return (
    <div className="page">
      <div className="card authCard">
        <h1 className="h2">Admin login</h1>
        <div className="muted">Prototype credentials: <strong>admin / admin</strong></div>

        <div className="stack" style={{ marginTop: 16 }}>
          <label className="field">
            <div className="label">Username</div>
            <input value={username} onChange={(e) => setUsername(e.target.value)} />
          </label>
          <label className="field">
            <div className="label">Password</div>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </label>
          {err ? <div className="error">{err}</div> : null}

          <button
            className="button"
            onClick={() => {
              setErr(null)
              const ok = adminLogin({ username, password })
              if (!ok) {
                setErr('Invalid credentials.')
                return
              }
              navigate('/admin/dashboard')
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

