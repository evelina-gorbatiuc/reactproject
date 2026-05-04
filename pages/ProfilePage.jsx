import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div style={{
        background: 'white', borderRadius: 16, padding: '2.5rem 2rem',
        width: '100%', maxWidth: 480, boxShadow: '0 4px 20px rgba(0,0,0,0.09)', textAlign: 'center'
      }}>
        <div style={{
          width: 80, height: 80, background: 'linear-gradient(135deg, #1a1a2e, #e94560)',
          color: 'white', fontSize: '2.2rem', fontWeight: 700, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem'
        }}>
          {user?.name?.[0]?.toUpperCase()}
        </div>

        <h1 style={{ fontSize: '1.5rem', color: '#1a1a2e', margin: '0 0 0.3rem' }}>{user?.name}</h1>
        <p style={{ color: '#888', fontSize: '0.9rem', margin: '0 0 2rem' }}>{user?.email}</p>

        <div style={{ textAlign: 'left', borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', padding: '1.25rem 0', marginBottom: '1.75rem' }}>
          {[
            { label: 'Логин', value: user?.username },
            { label: 'Email', value: user?.email },
            { label: 'Роль', value: 'Администратор' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
              <span style={{ color: '#999', fontSize: '0.85rem' }}>{row.label}</span>
              <span style={{ color: '#1a1a2e', fontWeight: 500 }}>{row.value}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link to="/manage" style={{
            background: '#1a1a2e', color: 'white', textDecoration: 'none',
            padding: '0.7rem', borderRadius: 8, fontWeight: 500, display: 'block'
          }}>⚙️ Управление товарами</Link>

          <button onClick={handleLogout} style={{
            background: '#fff0f3', color: '#e94560', border: 'none',
            padding: '0.7rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.95rem'
          }}>Выйти из аккаунта</button>
        </div>
      </div>
    </div>
  )
}