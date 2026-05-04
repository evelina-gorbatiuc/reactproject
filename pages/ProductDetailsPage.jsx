import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById, fetchById } = useProducts()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cached = getById(Number(id))
    if (cached) {
      setProduct(cached)
      setLoading(false)
      return
    }
    fetchById(id).then(data => {
      if (data) setProduct(data)
      else setError('Товар не найден')
      setLoading(false)
    })
  }, [id])

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Загрузка...</div>
  )

  if (error) return (
    <div style={{ textAlign: 'center', padding: '4rem', color: '#e94560' }}>
      <p>😕 {error}</p>
      <Link to="/products" style={{ color: '#e94560' }}>← Вернуться к списку</Link>
    </div>
  )

  if (!product) return null

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '0.95rem', marginBottom: '1.5rem', padding: 0 }}
      >← Назад</button>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem',
        background: 'white', borderRadius: 16, padding: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.09)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {product.images?.slice(0, 3).map((img, i) => (
            <img key={i} src={img} alt={product.title} style={{ width: '100%', borderRadius: 10, objectFit: 'cover' }} />
          ))}
          {!product.images && product.thumbnail && (
            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', borderRadius: 10 }} />
          )}
        </div>

        <div>
          <p style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '0 0 0.4rem' }}>
            {product.category}
          </p>
          <h1 style={{ fontSize: '1.7rem', color: '#1a1a2e', margin: '0 0 1rem' }}>{product.title}</h1>
          <p style={{ color: '#555', lineHeight: 1.65, marginBottom: '1.75rem' }}>{product.description}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
            <div>
              <p style={{ fontSize: '0.78rem', color: '#999', margin: '0 0 0.2rem' }}>Цена</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#e94560', margin: 0 }}>${product.price}</p>
            </div>
            {product.rating && (
              <div>
                <p style={{ fontSize: '0.78rem', color: '#999', margin: '0 0 0.2rem' }}>Рейтинг</p>
                <p style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>⭐ {product.rating}</p>
              </div>
            )}
            {product.stock !== undefined && (
              <div>
                <p style={{ fontSize: '0.78rem', color: '#999', margin: '0 0 0.2rem' }}>В наличии</p>
                <p style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>{product.stock} шт.</p>
              </div>
            )}
            {product.brand && (
              <div>
                <p style={{ fontSize: '0.78rem', color: '#999', margin: '0 0 0.2rem' }}>Бренд</p>
                <p style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>{product.brand}</p>
              </div>
            )}
          </div>

          <Link to="/products" style={{
            display: 'inline-block', background: '#1a1a2e', color: 'white',
            textDecoration: 'none', padding: '0.65rem 1.5rem', borderRadius: 8
          }}>← К списку товаров</Link>
        </div>
      </div>
    </div>
  )
}