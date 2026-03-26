function SearchForm({ formData, onChange, onAnalyze, onClear }) {
  return (
    <section className="card">
      <h2>Parámetros de búsqueda</h2>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="gene">Gen</label>
          <input
            id="gene"
            name="gene"
            type="text"
            placeholder="Ej. ACTN3"
            value={formData.gene}
            onChange={onChange}
          />
        </div>

        <div className="field">
          <label htmlFor="chrom">Cromosoma</label>
          <input
            id="chrom"
            name="chrom"
            type="text"
            placeholder="Ej. 11"
            value={formData.chrom}
            onChange={onChange}
          />
        </div>

        <div className="field">
          <label htmlFor="start">Posición inicial</label>
          <input
            id="start"
            name="start"
            type="number"
            placeholder="Ej. 66560624"
            value={formData.start}
            onChange={onChange}
          />
        </div>

        <div className="field">
          <label htmlFor="end">Posición final</label>
          <input
            id="end"
            name="end"
            type="number"
            placeholder="Ej. 66560624"
            value={formData.end}
            onChange={onChange}
          />
        </div>
      </div>

      <div className="actions">
        <button onClick={onAnalyze}>Procesar análisis</button>
        <button className="secondary" onClick={onClear}>
          Limpiar
        </button>
      </div>
    </section>
  )
}

export default SearchForm
