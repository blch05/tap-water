const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

// Helper para manejar errores de API
async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(error.message || error.error || 'Request failed')
  }
  return response.json()
}

// Helper para obtener el token del localStorage
function getAuthToken() {
  return localStorage.getItem('authToken')
}

// Helper para headers con autenticación
function getAuthHeaders() {
  const token = getAuthToken()
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  }
}

// Auth API
export const authAPI = {
  // Obtener mensaje para firmar
  async getMessage(address: string, chainId: number) {
    const response = await fetch(`${API_URL}/auth/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, chainId })
    })
    return handleResponse(response)
  },

  // Enviar firma y obtener JWT
  async signIn(message: string, signature: string) {
    const response = await fetch(`${API_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, signature })
    })
    return handleResponse(response)
  },

  // Verificar token
  async verifyToken() {
    const response = await fetch(`${API_URL}/auth/verify`, {
      headers: getAuthHeaders()
    })
    return handleResponse(response)
  }
}

// Faucet API
export const faucetAPI = {
  // Reclamar tokens
  async claimTokens() {
    const response = await fetch(`${API_URL}/faucet/claim`, {
      method: 'POST',
      headers: getAuthHeaders()
    })
    return handleResponse(response)
  },

  // Obtener estado del faucet para una dirección
  async getStatus(address: string) {
    const response = await fetch(`${API_URL}/faucet/status/${address}`, {
      headers: getAuthHeaders()
    })
    return handleResponse(response)
  },

  // Obtener información general del faucet
  async getInfo() {
    const response = await fetch(`${API_URL}/faucet/info`)
    return handleResponse(response)
  },

  // Obtener lista de usuarios
  async getUsers() {
    const response = await fetch(`${API_URL}/faucet/users`)
    return handleResponse(response)
  }
}

// Health check
export async function checkHealth() {
  const response = await fetch(`${API_URL}/health`)
  return handleResponse(response)
}
