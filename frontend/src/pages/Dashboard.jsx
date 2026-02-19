import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { automationAPI, authAPI } from '../api'

function Dashboard() {
  const [automations, setAutomations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    fetchAutomations()
  }, [])

  const fetchAutomations = async () => {
    try {
      const response = await automationAPI.getAutomations()
      setAutomations(response.data)
    } catch (err) {
      setError('Failed to load automations')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    authAPI.logout()
    navigate('/login')
  }

  const handleDelete = async (id) => {
    try {
      await automationAPI.deleteAutomation(id)
      setAutomations(automations.filter(a => a.id !== id))
    } catch (err) {
      setError('Failed to delete automation')
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Dashboard</h1>
        <div>
          <span style={{ marginRight: '20px' }}>Welcome, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading automations...</p>
      ) : (
        <div>
          <h2>Your Automations</h2>
          {automations.length === 0 ? (
            <p>No automations yet. <a href="/templates">Create one from templates</a></p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Name</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '10px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {automations.map((automation) => (
                  <tr key={automation.id} style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '10px' }}>{automation.name}</td>
                    <td style={{ padding: '10px' }}>{automation.status || 'active'}</td>
                    <td style={{ padding: '10px' }}>
                      <button onClick={() => handleDelete(automation.id)} style={{ color: 'red' }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}

export default Dashboard
