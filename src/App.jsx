import { useState } from 'react'
import Header from './components/Header'
import SearchForm from './components/SearchForm'
import StatusPanel from './components/StatusPanel'
import SummaryCards from './components/SummaryCards'
import ResultsTable from './components/ResultsTable'
import ExportButtons from './components/ExportButtons'
import { mockResults } from './data/mockResults'

function App() {
  const [formData, setFormData] = useState({
    gene: '',
    chrom: '',
    start: '',
    end: '',
  })

  const [status, setStatus] = useState('Esperando parámetros para iniciar el análisis.')
  const [results, setResults] = useState([])

  // Actualiza el estado del formulario cada vez que el usuario escribe.
  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Limpia el formulario y la tabla de resultados.
  const handleClear = () => {
    setFormData({ gene: '', chrom: '', start: '', end: '' })
    setResults([])
    setStatus('Formulario reiniciado. Esperando nuevos parámetros.')
  }

  // Simula el análisis usando datos locales.
  const handleAnalyze = () => {
    setStatus('Procesando análisis...')

    const filteredResults = mockResults.filter((item) => {
      const matchesGene = formData.gene
        ? item.gene.toLowerCase().includes(formData.gene.toLowerCase())
        : true

      const matchesChrom = formData.chrom
        ? item.chrom.toLowerCase().includes(formData.chrom.toLowerCase())
        : true

      const numericPos = Number(item.pos)
      const startOk = formData.start ? numericPos >= Number(formData.start) : true
      const endOk = formData.end ? numericPos <= Number(formData.end) : true

      return matchesGene && matchesChrom && startOk && endOk
    })

    setTimeout(() => {
      setResults(filteredResults)
      setStatus(
        filteredResults.length > 0
          ? 'Análisis completado correctamente.'
          : 'No se encontraron variantes con esos parámetros.',
      )
    }, 900)
  }

  return (
    <main className="app-shell">
      <Header />

      <SearchForm
        formData={formData}
        onChange={handleChange}
        onAnalyze={handleAnalyze}
        onClear={handleClear}
      />

      <StatusPanel status={status} />
      <SummaryCards results={results} />
      <ResultsTable results={results} />
      <ExportButtons results={results} />
    </main>
  )
}

export default App
