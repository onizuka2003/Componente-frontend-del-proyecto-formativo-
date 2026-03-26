function StatusPanel({ status }) {
  return (
    <section className="card status-card">
      <h2>Estado del proceso</h2>
      <p>{status}</p>
    </section>
  )
}

export default StatusPanel
