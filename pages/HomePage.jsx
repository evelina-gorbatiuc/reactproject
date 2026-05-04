import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const { isAuth } = useAuth()

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
        borderRadius: 16, padding: '3rem 2rem', textAlign: 'center', color: 'white', marginBottom: '2rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 1rem' }}>🛒 DummyStore</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Учебный SPA-магазин на React Router
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/products" style={{
            background: '#e94560', color: 'white', padding: '0.75rem 1.75rem',
            borderRadius: 8, textDecoration: 'none', fontWeight: 600
          }}>Смотреть товары →</Link>

          {isAuth
            ? <Link to="/manage" style={{
                background: 'rgba(255,255,255,0.15)', color: 'white', padding: '0.75rem 1.75rem',
                borderRadius: 8, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.3)'
              }}>Управление товарами</Link>
            : <Link to="/login" style={{
                background: 'rgba(255,255,255,0.15)', color: 'white', padding: '0.75rem 1.75rem',
                borderRadius: 8, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.3)'
              }}>Войти в систему</Link>
          }
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
        {[
          { icon: '🔍', title: 'Поиск и фильтры', text: 'Ищите товары по названию, фильтруйте по категории и цене.', link: '/products', label: 'К товарам' },
          { icon: '📋', title: 'Детали товара', text: 'Подробная информация о каждом товаре.', link: '/products', label: 'Выбрать товар' },
          { icon: '⚙️', title: 'Управление', text: 'Добавляйте, редактируйте и удаляйте товары.', link: isAuth ? '/manage' : '/login', label: isAuth ? 'Перейти' : 'Войти для доступа' },
        ].map(card => (
          <div key={card.title} style={{
            background: 'white', borderRadius: 12, padding: '1.75rem',
            boxShadow: '0 2px 10px rgba(0,0,0,0.07)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{card.icon}</div>
            <h3 style={{ margin: '0 0 0.5rem', color: '#1a1a2e' }}>{card.title}</h3>
            <p style={{ color: '#666', fontSize: '0.92rem', marginBottom: '1rem' }}>{card.text}</p>
            <Link to={card.link} style={{ color: '#e94560', fontWeight: 600, fontSize: '0.9rem' }}>{card.label}</Link>
          </div>
        ))}
      </div>
    </div>
  )
}