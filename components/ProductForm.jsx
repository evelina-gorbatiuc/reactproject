import { useState, useEffect } from 'react'

function ProductForm({ editing, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '')
      setPrice(editing.price?.toString() || '')
      setDescription(editing.description || '')
    } else {
      setTitle('')
      setPrice('')
      setDescription('')
    }
  }, [editing])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !price.trim()) return
    onSubmit({
      ...(editing || {}),
      title: title.trim(),
      price: parseFloat(price),
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>{editing ? 'Редактировать товар' : 'Добавить товар'}</h3>
      <label>Название:<br />
        <input value={title} onChange={e => setTitle(e.target.value)} />
      </label>
      <label>Цена:<br />
        <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} />
      </label>
      <label>Описание:<br />
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </label>
      <button type="submit">{editing ? 'Сохранить' : 'Добавить'}</button>
      <button type="button" onClick={onCancel}>Отмена</button>
    </form>
  )
}
export default ProductForm