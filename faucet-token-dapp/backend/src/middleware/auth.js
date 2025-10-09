import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'

const JWT_SECRET = config.JWT_SECRET

export function verifyToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Authentication required',
        message: 'No token provided'
      })
    }

    const token = authHeader.substring(7) // Remove 'Bearer ' prefix

    try {
      const decoded = jwt.verify(token, JWT_SECRET)
      req.user = decoded
      next()
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          error: 'Token expired',
          message: 'Please sign in again'
        })
      }
      return res.status(401).json({ 
        error: 'Invalid token',
        message: 'Authentication failed'
      })
    }
  } catch (error) {
    console.error('Auth middleware error:', error)
    return res.status(500).json({ 
      error: 'Authentication error',
      message: 'Internal server error'
    })
  }
}
