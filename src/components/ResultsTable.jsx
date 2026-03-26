function ResultsTable({ results }) {
  return (
    <section className="card">
      <h2>Resultados</h2>

      {results.length === 0 ? (
        <p>No hay resultados para mostrar todavía.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Gen</th>
                <th>Cromosoma</th>
                <th>Posición</th>
                <th>Ref</th>
                <th>Alt</th>
                <th>rsID</th>
                <th>Consecuencia</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, index) => (
                <tr key={`${item.rsid}-${index}`}>
                  <td>{item.gene}</td>
                  <td>{item.chrom}</td>
                  <td>{item.pos}</td>
                  <td>{item.ref}</td>
                  <td>{item.alt}</td>
                  <td>{item.rsid}</td>
                  <td>{item.consequence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ResultsTable
