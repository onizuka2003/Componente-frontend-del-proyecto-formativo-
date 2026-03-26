function SummaryCards({ results }) {
  const uniqueGenes = new Set(results.map((item) => item.gene)).size

  const cards = [
    { label: 'Variantes encontradas', value: results.length },
    { label: 'Genes detectados', value: uniqueGenes },
    { label: 'Resultados visibles', value: results.length > 0 ? 'Sí' : 'No' },
  ]

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article key={card.label} className="summary-card">
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  )
}

export default SummaryCards
