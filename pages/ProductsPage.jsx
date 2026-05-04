import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import { useFiltersStore } from '../store/useFiltersStore'
import Filters from '../components/Filters'

export default function ProductsPage() {
  const { products, loading, error, fetchEntities } = useProducts()
  const {
    search, category, minPrice, maxPrice, sortBy, page, perPage,
    setSearch, setCategory, setMinPrice, setMaxPrice, setSortBy, setPage, reset
  } = useFiltersStore()

  useEffect(() => {
    fetchEntities(page, perPage)
  }, [page, perPage])

  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category).filter(Boolean))]
  }, [products])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    const min = minPrice !== '' ? parseFloat(minPrice) : null
    const max = maxPrice !== '' ? parseFloat(maxPrice) : null

    let result = products.filter(p => {
      const matchSearch = !q || p.title?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
      const matchCategory = !category || p.category === category
      const matchMin = min === null || p.price >= min
      const matchMax = max === null || p.price <= max
      return matchSearch && matchCategory && matchMin && matchMax
    })

    if (sortBy === 'price_asc') result = [...result].sort((a, b) => a.price - b.price)
    else if (sortBy === 'price_desc') result = [...result].sort((a, b) => b.price - a.price)
    else if (sortBy === 'title') result = [...result].sort((a, b) => a.title.localeCompare(b.title))
    else if (sortBy === 'rating') result = [...result].sort((a, b) => (b.rating || 0) - (a.rating || 0))

    return result
  }, [products, search, category, minPrice, maxPrice, sortBy])

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.25rem' }}>
        <h1 style={{ margin: 0, color: '#1a1a2e' }}>Каталог товаров</h1>
        {!loading && filtered.length > 0 && (
          <span style={{ color: '#888', fontSize: '0.92rem' }}>Найдено: {filtered.length}</span>
        )}
      </div>

      <Filters
        search={search} onSearch={setSearch}
        category={category} onCategory={setCategory} categories={categories}
        minPrice={minPrice} maxPrice={maxPrice}
        onMinPrice={setMinPrice} onMaxPrice={setMaxPrice}
        sortBy={sortBy} onSortBy={setSortBy}
        onReset={reset}
      />

      {loading && <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>Загрузка...</div>}
      {error && <div style={{ textAlign: 'center', padding: '2rem', color: '#e94560' }}>⚠️ {error}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
          😕 Ничего не найдено.{' '}
          <button onClick={reset} style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', textDecoration: 'underline' }}>
            Сбросить фильтры
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        {filtered.map(product => (
          <div key={product.id} style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            {product.thumbnail && (
              <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            )}
            <div style={{ padding: '0.85rem 1rem' }}>
              <p style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', margin: '0 0 0.25rem' }}>{product.category}</p>
              <p style={{ fontWeight: 600, color: '#1a1a2e', margin: '0 0 0.4rem', fontSize: '0.95rem' }}>{product.title}</p>
              <p style={{ color: '#e94560', fontWeight: 700, margin: '0 0 0.75rem' }}>${product.price}</p>
              <Link to={`/products/${product.id}`} style={{
                background: '#1a1a2e', color: 'white', textDecoration: 'none',
                padding: '0.35rem 0.75rem', borderRadius: 6, fontSize: '0.82rem'
              }}>Подробнее</Link>
            </div>
          </div>
        ))}
      </div>

      {!loading && products.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}>
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            style={{ background: '#1a1a2e', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: 7, cursor: 'pointer' }}
          >← Назад</button>
          <span style={{ color: '#555' }}>Страница {page}</span>
          <button
            disabled={filtered.length < perPage}
            onClick={() => setPage(page + 1)}
            style={{ background: '#1a1a2e', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: 7, cursor: 'pointer' }}
          >Вперёд →</button>
        </div>
      )}
    </div>
  )
}