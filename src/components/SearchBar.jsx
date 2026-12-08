import Icon from './Icon.jsx'

export default function SearchBar({ search, onSearchChange, sortOrder, onSortChange }) {
  return (
    <div className="toolbar">
      <label className="search-field">
        <Icon name="search" size={19} />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Rechercher un nom..."
          aria-label="Rechercher un contact par nom"
        />
        {search && (
          <button
            className="search-clear"
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Effacer la recherche"
          >
            ×
          </button>
        )}
      </label>
      <label className="sort-field">
        <span>Trier par</span>
        <select
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
          aria-label="Ordre de tri des contacts"
        >
          <option value="asc">Nom · A à Z</option>
          <option value="desc">Nom · Z à A</option>
        </select>
      </label>
    </div>
  )
}
