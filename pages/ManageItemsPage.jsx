import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import ProductFormRHF from '../components/ProductFormRHF'

export default function ManageItemsPage() {
  const { products, loading, error, fetchEntities, addEntity, updateEntity, deleteEntity } = useProducts()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    if (products.length === 0) fetchEntities(1, 20)
  }, [])

  const filtered = products.filter(p =>
    !search || p.title?.toLowerCase().includes(search.toLowerCase())
  )

  function openAdd() { setEditing(null); setShowForm(true) }
  function openEdit(p) { setEditing(p); setShowForm(true) }
  function closeForm() { setEditing(null); setShowForm(false) }

  function handleSubmit(product) {
    if (editing) updateEntity(product)
    else addEntity(product)
    closeForm()
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <h1 style={{ margin: 0, color: '#1a1a2e' }}>Управление товарами</h1>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => navigate(-1)} style={{
            background: '#f0f0f0', border: 'none', padding: '0.55rem 1rem',
            borderRadius: 7, cursor: 'pointer', fontSize: '0.9rem'
          }}>← Назад</button>
          <button onClick={openAdd} style={{
            background: '#e94560', color: 'white', border: 'none',
            padding: '0.55rem 1.1rem', borderRadius: 7, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600
          }}>+ Добавить</button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
        <input
          type="text"
          placeholder="🔍 Поиск по названию..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, maxWidth: 400, padding: '0.55rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', outline: 'none' }}
        />
        <span style={{ color: '#888', fontSize: '0.88rem' }}>{filtered.length} товаров</span>
      </div>

      {loading && <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Загрузка...</div>}
      {error && <div style={{ textAlign: 'center', padding: '2rem', color: '#e94560' }}>⚠️ {error}</div>}

      <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.07)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <thead>
            <tr style={{ background: '#f8f9fa' }}>
              {['ID', 'Фото', 'Название', 'Категория', 'Цена', 'Действия'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.82rem', color: '#888', textTransform: 'uppercase', borderBottom: '1px solid #eee' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                <td style={{ padding: '0.7rem 1rem', color: '#aaa', fontSize: '0.82rem' }}>#{p.id}</td>
                <td style={{ padding: '0.7rem 1rem' }}>
                  {p.thumbnail && <img src={p.thumbnail} alt={p.title} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }} />}
                </td>
                <td style={{ padding: '0.7rem 1rem', fontWeight: 500, color: '#1a1a2e', maxWidth: 220 }}>{p.title}</td>
                <td style={{ padding: '0.7rem 1rem' }}>
                  <span style={{ background: '#f0f0f0', padding: '0.2rem 0.55rem', borderRadius: 20, fontSize: '0.78rem', color: '#666' }}>{p.category}</span>
                </td>
                <td style={{ padding: '0.7rem 1rem', fontWeight: 700, color: '#e94560' }}>${p.price}</td>
                <td style={{ padding: '0.7rem 1rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button onClick={() => openEdit(p)} style={{ background: 'none', border: '1px solid #e8e8e8', borderRadius: 6, padding: '0.3rem 0.55rem', cursor: 'pointer' }}>✏️</button>
                    <button onClick={() => setDeleteId(p.id)} style={{ background: 'none', border: '1px solid #e8e8e8', borderRadius: 6, padding: '0.3rem 0.55rem', cursor: 'pointer' }}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && filtered.length === 0 && (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Ничего не найдено</p>
        )}
      </div>

      {showForm && (
        <ProductFormRHF editing={editing} onSubmit={handleSubmit} onCancel={closeForm} />
      )}

      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: '2rem', maxWidth: 360, width: '90%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.25)' }}>
            <h3 style={{ margin: '0 0 0.5rem', color: '#1a1a2e' }}>Удалить товар?</h3>
            <p style={{ color: '#888', margin: '0 0 1.5rem' }}>Это действие нельзя отменить.</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => { deleteEntity(deleteId); setDeleteId(null) }} style={{
                flex: 1, background: '#e94560', color: 'white', border: 'none',
                padding: '0.65rem', borderRadius: 8, cursor: 'pointer', fontWeight: 600
              }}>Удалить</button>
              <button onClick={() => setDeleteId(null)} style={{
                flex: 1, background: '#f0f0f0', color: '#444', border: 'none',
                padding: '0.65rem', borderRadius: 8, cursor: 'pointer'
              }}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}