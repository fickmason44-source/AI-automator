import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = token
  }
  return config
})

// Auth endpoints
export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  register: (email, password, name) => 
    api.post('/auth/register', { email, password, name }),
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}

// Automation endpoints
export const automationAPI = {
  getAutomations: () => 
    api.get('/automation'),
  createAutomation: (data) => 
    api.post('/automation', data),
  updateAutomation: (id, data) => 
    api.put(`/automation/${id}`, data),
  deleteAutomation: (id) => 
    api.delete(`/automation/${id}`)
}

// Template endpoints
export const templatesAPI = {
  getTemplates: () => 
    api.get('/templates'),
  createTemplate: (data) => 
    api.post('/templates', data),
  updateTemplate: (id, data) => 
    api.put(`/templates/${id}`, data),
  deleteTemplate: (id) => 
    api.delete(`/templates/${id}`)
}

// Integrations endpoints
export const integrationsAPI = {
  getIntegrations: () => 
    api.get('/integrations'),
  connectIntegration: (type, data) => 
    api.post(`/integrations/${type}`, data),
  disconnectIntegration: (type) => 
    api.delete(`/integrations/${type}`)
}

export default api
