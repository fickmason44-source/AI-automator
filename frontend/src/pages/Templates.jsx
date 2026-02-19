import { useState, useEffect } from 'react'
import { templatesAPI, automationAPI } from '../api'
import DragDropBuilder from '../components/DragDropBuilder'

function Templates() {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  useEffect(() => {
    fetchTemplates()
  }, [])

  const fetchTemplates = async () => {
    try {
      const response = await templatesAPI.getTemplates()
      setTemplates(response.data)
    } catch (err) {
      setError('Failed to load templates')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleUseTemplate = (template) => {
    setSelectedTemplate(template)
  }

  const handleSave = async (automationData) => {
    try {
      await automationAPI.createAutomation(automationData)
      alert('Automation created successfully!')
      setSelectedTemplate(null)
    } catch (err) {
      setError('Failed to create automation')
    }
  }

  if (selectedTemplate) {
    return (
      <div style={{ padding: '20px' }}>
        <button onClick={() => setSelectedTemplate(null)}>← Back to Templates</button>
        <h2>Configure {selectedTemplate.name}</h2>
        <DragDropBuilder 
          template={selectedTemplate} 
          onSave={handleSave}
        />
      </div>
    )
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Templates</h1>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading templates...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {templates.map((template) => (
            <div key={template.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <h3>{template.name}</h3>
              <p>{template.description}</p>
              <button onClick={() => handleUseTemplate(template)}>
                Use Template
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Templates
