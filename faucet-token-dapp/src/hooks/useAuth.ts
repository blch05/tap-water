import { useAccount, useSignMessage } from 'wagmi'
import { useState, useEffect } from 'react'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

export function useAuth() {
  const { address, isConnected, chain } = useAccount()
  const { signMessageAsync } = useSignMessage()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [authToken, setAuthToken] = useState<string | null>(null)

  // Verificar si hay token guardado al cargar
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken')
    const savedAddress = localStorage.getItem('authAddress')
    
    if (savedToken && savedAddress === address?.toLowerCase()) {
      setAuthToken(savedToken)
      // Verificar que el token sigue siendo válido
      authAPI.verifyToken()
        .then(result => {
          if (result.valid) {
            setIsAuthenticated(true)
          } else {
            signOut()
          }
        })
        .catch(() => signOut())
    } else if (savedToken) {
      // Token existe pero para otra dirección
      signOut()
    }
  }, [address])

  // Sign in con SIWE
  const signIn = async () => {
    if (!address || !isConnected) {
      toast.error('Por favor conecta tu wallet primero')
      return false
    }

    setIsAuthenticating(true)

    try {
      // 1. Obtener mensaje del backend
      const { message } = await authAPI.getMessage(address, chain?.id || 11155111)

      // 2. Firmar mensaje con wallet
      toast.loading('Firma el mensaje en tu wallet...', { id: 'signing' })
      const signature = await signMessageAsync({ message })
      toast.dismiss('signing')

      // 3. Enviar firma al backend y obtener JWT
      toast.loading('Autenticando...', { id: 'auth' })
      const result = await authAPI.signIn(message, signature)
      toast.dismiss('auth')

      // 4. Guardar token
      localStorage.setItem('authToken', result.token)
      localStorage.setItem('authAddress', result.address.toLowerCase())
      setAuthToken(result.token)
      setIsAuthenticated(true)

      toast.success('¡Autenticación exitosa! 🎉')
      return true
    } catch (error: any) {
      console.error('Authentication error:', error)
      toast.error(error.message || 'Error al autenticar')
      toast.dismiss('signing')
      toast.dismiss('auth')
      return false
    } finally {
      setIsAuthenticating(false)
    }
  }

  // Sign out
  const signOut = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authAddress')
    setAuthToken(null)
    setIsAuthenticated(false)
    toast.success('Sesión cerrada')
  }

  // Limpiar autenticación si cambia la dirección
  useEffect(() => {
    const savedAddress = localStorage.getItem('authAddress')
    if (address && savedAddress && savedAddress !== address.toLowerCase()) {
      signOut()
    }
  }, [address])

  return {
    isAuthenticated,
    isAuthenticating,
    authToken,
    signIn,
    signOut
  }
}
