function ExportButtons({ results }) {
  // Exporta los resultados visibles en formato CSV.
  const exportCSV = () => {
    if (results.length === 0) {
      alert('No hay datos para exportar.')
      return
    }

    const headers = ['Gen', 'Cromosoma', 'Posición', 'Ref', 'Alt', 'rsID', 'Consecuencia']
    const rows = results.map((item) => [
      item.gene,
      item.chrom,
      item.pos,
      item.ref,
      item.alt,
      item.rsid,
      item.consequence,
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'sportvar_resultados.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className="card">
      <h2>Exportación</h2>
      <div className="actions">
        <button onClick={exportCSV}>Exportar CSV</button>
      </div>
    </section>
  )
}

export default ExportButtons
