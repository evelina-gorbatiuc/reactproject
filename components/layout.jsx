import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { isAuth, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div>
      <header style={{ background: '#1a1a2e', padding: '0 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', height: 60, display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <NavLink to="/" style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem', textDecoration: 'none' }}>
            🛒 DummyStore
          </NavLink>

          <nav style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
            <NavLink to="/" end style={({ isActive }) => ({
              color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
              background: isActive ? '#e94560' : 'transparent',
              padding: '0.4rem 0.85rem', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem'
            })}>Главная</NavLink>

            <NavLink to="/products" style={({ isActive }) => ({
              color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
              background: isActive ? '#e94560' : 'transparent',
              padding: '0.4rem 0.85rem', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem'
            })}>Товары</NavLink>

            {isAuth && <>
              <NavLink to="/manage" style={({ isActive }) => ({
                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                background: isActive ? '#e94560' : 'transparent',
                padding: '0.4rem 0.85rem', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem'
              })}>Управление</NavLink>

              <NavLink to="/profile" style={({ isActive }) => ({
                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                background: isActive ? '#e94560' : 'transparent',
                padding: '0.4rem 0.85rem', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem'
              })}>Профиль</NavLink>
            </>}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {isAuth ? <>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>👋 {user.name}</span>
              <button onClick={handleLogout} style={{
                background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.25)',
                padding: '0.35rem 0.85rem', borderRadius: 6, cursor: 'pointer', fontSize: '0.85rem'
              }}>Выйти</button>
            </> : (
              <NavLink to="/login" style={{
                background: '#e94560', color: 'white', textDecoration: 'none',
                padding: '0.35rem 0.85rem', borderRadius: 6, fontSize: '0.85rem'
              }}>Войти</NavLink>
            )}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Outlet />
      </main>

      <footer style={{ background: '#1a1a2e', color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '1rem', fontSize: '0.85rem' }}>
        <p>© 2025 DummyStore</p>
      </footer>
    </div>
  )
}