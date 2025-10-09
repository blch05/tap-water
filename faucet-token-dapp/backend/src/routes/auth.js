import express from 'express'
import { SiweMessage } from 'siwe'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import { config } from '../config/env.js'

const router = express.Router()
const JWT_SECRET = config.JWT_SECRET

// Store para mensajes pendientes (en producción usar Redis)
const pendingMessages = new Map()

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // 10 requests por ventana
  message: { error: 'Too many authentication attempts, please try again later' }
})

// POST /api/auth/message - Generar mensaje para firma
router.post('/message', authLimiter, async (req, res, next) => {
  try {
    const { address, chainId } = req.body

    if (!address) {
      return res.status(400).json({ 
        error: 'Missing address',
        message: 'Wallet address is required'
      })
    }

    // Crear mensaje SIWE
    const message = new SiweMessage({
      domain: req.headers.host || 'localhost:3001',
      address,
      statement: 'Sign in to FaucetToken dApp',
      uri: `${req.protocol}://${req.headers.host}`,
      version: '1',
      chainId: chainId || 11155111, // Sepolia
      nonce: generateNonce(),
      issuedAt: new Date().toISOString()
    })

    const messageString = message.prepareMessage()

    // Guardar mensaje para validación posterior
    pendingMessages.set(address.toLowerCase(), {
      message: messageString,
      timestamp: Date.now()
    })

    // Limpiar mensajes antiguos (más de 10 minutos)
    cleanupOldMessages()

    res.json({ 
      message: messageString,
      success: true
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/auth/signin - Verificar firma y generar JWT
router.post('/signin', authLimiter, async (req, res, next) => {
  try {
    const { message, signature } = req.body

    if (!message || !signature) {
      return res.status(400).json({ 
        error: 'Missing data',
        message: 'Message and signature are required'
      })
    }

    // Parsear mensaje SIWE
    const siweMessage = new SiweMessage(message)
    
    // Verificar que el mensaje existe en pendientes
    const address = siweMessage.address.toLowerCase()
    const pending = pendingMessages.get(address)

    if (!pending) {
      return res.status(400).json({
        error: 'Message not found',
        message: 'Please request a new message'
      })
    }

    // Verificar que el mensaje no ha expirado (10 minutos)
    const messageAge = Date.now() - pending.timestamp
    if (messageAge > 10 * 60 * 1000) {
      pendingMessages.delete(address)
      return res.status(400).json({
        error: 'Message expired',
        message: 'Please request a new message'
      })
    }

    try {
      // Verificar firma
      const fields = await siweMessage.verify({ signature })

      // Verificar que la firma es válida
      if (!fields.success) {
        throw new Error('Signature verification failed')
      }

      // Limpiar mensaje pendiente
      pendingMessages.delete(address)

      // Generar JWT
      const token = jwt.sign(
        { 
          address: siweMessage.address,
          chainId: siweMessage.chainId
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      )

      res.json({ 
        token,
        address: siweMessage.address,
        success: true
      })
    } catch (error) {
      console.error('Signature verification error:', error)
      return res.status(401).json({
        error: 'Invalid signature',
        message: 'Signature verification failed'
      })
    }
  } catch (error) {
    next(error)
  }
})

// GET /api/auth/verify - Verificar si el token es válido
router.get('/verify', (req, res) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.json({ valid: false })
    }

    const token = authHeader.substring(7)

    try {
      const decoded = jwt.verify(token, JWT_SECRET)
      res.json({ 
        valid: true,
        address: decoded.address
      })
    } catch (error) {
      res.json({ valid: false })
    }
  } catch (error) {
    res.json({ valid: false })
  }
})

// Helpers
function generateNonce() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15)
}

function cleanupOldMessages() {
  const now = Date.now()
  const maxAge = 10 * 60 * 1000 // 10 minutos

  for (const [address, data] of pendingMessages.entries()) {
    if (now - data.timestamp > maxAge) {
      pendingMessages.delete(address)
    }
  }
}

export default router
