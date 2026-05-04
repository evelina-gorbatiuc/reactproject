import { useEffect , useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import ProductFormRHF from '../components/ProductFormRHF'

export default function ProductEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById, fetchById, addEntity, updateEntity } = useProducts()
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    if (!id) return
    const cached = getById(Number(id))
    if (cached) {
      setEditing(cached)
      setLoading(false)
      return
    }
    fetchById(id).then(data => {
      setEditing(data)
      setLoading(false)
    })
  }, [id])

  function handleSubmit(data) {
    if (id) {
      updateEntity({ ...editing, ...data })
    } else {
      addEntity({ ...data, id: Date.now() })
    }
    navigate('/products')
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Загрузка...</div>

  return (
    <div>
      <h1 style={{ color: '#1a1a2e' }}>{id ? 'Редактировать товар' : 'Новый товар'}</h1>
      <ProductFormRHF
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/products')}
      />
    </div>
  )
}