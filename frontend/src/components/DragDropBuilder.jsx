import { useState } from 'react'

function DragDropBuilder({ template, onSave }) {
  const [name, setName] = useState(template.name)
  const [config, setConfig] = useState(template.config || {})
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    setLoading(true)
    try {
      await onSave({
        name,
        template_id: template.id,
        config
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <label>
          Automation Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: '10px', padding: '8px', width: '300px' }}
          />
        </label>
      </div>

      <div style={{ 
        border: '2px dashed #ccc', 
        padding: '20px', 
        minHeight: '300px',
        minWidth: '600px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3>Drag and Drop Builder</h3>
        <p>Configure your automation here</p>
        <div style={{ padding: '20px', backgroundColor: '#fff', border: '1px solid #ddd', minHeight: '200px' }}>
          <p>Template: {template.name}</p>
          <pre>{JSON.stringify(config, null, 2)}</pre>
        </div>
      </div>

      <div>
        <button 
          onClick={handleSave} 
          disabled={loading}
          style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer' }}
        >
          {loading ? 'Saving...' : 'Save Automation'}
        </button>
        <button style={{ padding: '10px 20px' }}>
          Preview
        </button>
      </div>
    </div>
  )
}

export default DragDropBuilder
