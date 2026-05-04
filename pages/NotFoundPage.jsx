import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>404</div>
      <h1 style={{ color: '#1a1a2e', fontSize: '1.75rem', margin: '0 0 0.75rem' }}>Страница не найдена</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>Такой страницы не существует.</p>
      <Link to="/" style={{
        background: '#e94560', color: 'white', textDecoration: 'none',
        padding: '0.75rem 1.75rem', borderRadius: 8, fontWeight: 600
      }}>← На главную</Link>
    </div>
  )
}