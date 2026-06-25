export default function FilterPanel({ onFilter, activeGenre, activeYear }) {
  const genres = [
    { id: '', name: 'All Genres' },
    { id: '28', name: 'Action' },
    { id: '35', name: 'Comedy' },
    { id: '878', name: 'Sci-Fi' },
    { id: '18', name: 'Drama' },
    { id: '27', name: 'Horror' },
  ];

  const years = [
    { value: '', label: 'All Years' },
    { value: '2026', label: '2026' },
    { value: '2025', label: '2025' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
  ];

  return (
    <div className="filter-panel-wrapper">
      <div className="filter-section">
        <span className="filter-label">Genres:</span>
        <div className="filter-pills no-scrollbar">
          {genres.map((g) => (
            <button
              key={g.id}
              onClick={() => onFilter(g.id, activeYear)}
              className={`filter-pill ${activeGenre === g.id ? 'active' : ''}`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <span className="filter-label">Year:</span>
        <div className="filter-pills no-scrollbar">
          {years.map((y) => (
            <button
              key={y.value}
              onClick={() => onFilter(activeGenre, y.value)}
              className={`filter-pill ${activeYear === y.value ? 'active' : ''}`}
            >
              {y.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}