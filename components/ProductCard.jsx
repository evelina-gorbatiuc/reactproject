import { Link } from 'react-router-dom'

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} className="card-img" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><strong>${product.price}</strong></p>
      <Link to={`/products/${product.id}`}>Подробнее</Link>
      <button onClick={() => onEdit(product)}>Изменить</button>
      <button onClick={() => onDelete(product.id)}>Удалить</button>
    </div>
  )
}
export default ProductCard