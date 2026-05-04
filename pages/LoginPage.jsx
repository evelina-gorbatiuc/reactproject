import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const from = location.state?.from?.pathname || '/profile'

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) {
      setError('Введите логин и пароль')
      return
    }
    const ok = login(form.username, form.password)
    if (ok) {
      navigate(from, { replace: true })
    } else {
      setError('Неверные данные')
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '2rem' }}>
      <div style={{
        background: 'white', borderRadius: 16, padding: '2.5rem 2rem',
        width: '100%', maxWidth: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.1)', textAlign: 'center'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🛒</div>
        <h1 style={{ fontSize: '1.5rem', color: '#1a1a2e', margin: '0 0 0.5rem' }}>Вход в DummyStore</h1>
        <p style={{ color: '#888', fontSize: '0.88rem', margin: '0 0 1.5rem' }}>Введите любой логин и пароль</p>

        {location.state?.from && (
          <div style={{
            background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 8,
            padding: '0.6rem 0.9rem', fontSize: '0.85rem', color: '#7a5f00',
            marginBottom: '1.25rem', textAlign: 'left'
          }}>
            🔒 Войдите, чтобы попасть на <b>{location.state.from.pathname}</b>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem', fontSize: '0.88rem', color: '#444', fontWeight: 500 }}>
            Логин
            <input
              type="text"
              placeholder="Например: admin"
              value={form.username}
              onChange={e => { setForm(f => ({ ...f, username: e.target.value })); setError('') }}
              style={{ padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', outline: 'none' }}
              autoFocus
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem', fontSize: '0.88rem', color: '#444', fontWeight: 500 }}>
            Пароль
            <input
              type="password"
              placeholder="Любой пароль"
              value={form.password}
              onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setError('') }}
              style={{ padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', outline: 'none' }}
            />
          </label>

          {error && (
            <div style={{ background: '#fff0f3', color: '#e94560', borderRadius: 7, padding: '0.5rem 0.8rem', fontSize: '0.88rem', marginBottom: '1rem' }}>
              ⚠️ {error}
            </div>
          )}

          <button type="submit" style={{
            width: '100%', background: '#e94560', color: 'white', border: 'none',
            padding: '0.75rem', borderRadius: 8, fontSize: '1rem', fontWeight: 600, cursor: 'pointer'
          }}>Войти →</button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.88rem' }}>
          <Link to="/" style={{ color: '#888', textDecoration: 'none' }}>← На главную</Link>
        </p>
      </div>
    </div>
  )
}