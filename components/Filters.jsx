function Filters({ search, onSearch, category, onCategory, categories, minPrice, maxPrice, onMinPrice, onMaxPrice, sortBy, onSortBy, onReset }) {
  return (
    <div className="filters">
      <input
        placeholder="Поиск по названию или описанию..."
        value={search}
        onChange={e => onSearch(e.target.value)}
      />

      <select value={category} onChange={e => onCategory(e.target.value)}>
        <option value="">Все категории</option>
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <label>
        Цена от:
        <input type="number" value={minPrice} onChange={e => onMinPrice(e.target.value)} min="0" />
      </label>

      <label>
        до:
        <input type="number" value={maxPrice} onChange={e => onMaxPrice(e.target.value)} min="0" />
      </label>

      <select value={sortBy} onChange={e => onSortBy(e.target.value)}>
        <option value="">Без сортировки</option>
        <option value="price_asc">Цена ↑</option>
        <option value="price_desc">Цена ↓</option>
        <option value="title">По названию</option>
        <option value="rating">По рейтингу</option>
      </select>

      <button onClick={onReset}>Сбросить фильтры</button>
    </div>
  )
}

export default Filters