import express from 'express'
import cors from 'cors'
import { config } from './config/env.js'
import authRoutes from './routes/auth.js'
import faucetRoutes from './routes/faucet.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = config.PORT

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  config.FRONTEND_URL
].filter((url, index, self) => url && self.indexOf(url) === index)

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true)
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true
}))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/faucet', faucetRoutes)

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'FaucetToken Backend API',
    timestamp: new Date().toISOString()
  })
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`)
  console.log(`📡 Environment: ${config.NODE_ENV}`)
  console.log(`🔗 Contract: ${config.CONTRACT_ADDRESS}`)
})

export default app
