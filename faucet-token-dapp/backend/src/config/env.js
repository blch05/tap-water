import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load .env from backend folder (two levels up from config/)
const envPath = join(__dirname, '..', '..', '.env')
dotenv.config({ path: envPath })

console.log(`Loading .env from: ${envPath}`)

// Export environment variables with validation
export const config = {
  // Server
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  
  // JWT
  JWT_SECRET: process.env.JWT_SECRET,
  
  // Blockchain
  PRIVATE_KEY: process.env.PRIVATE_KEY,
  RPC_URL: process.env.RPC_URL,
  CONTRACT_ADDRESS: process.env.CONTRACT_ADDRESS,
}

// Validate required environment variables
const requiredVars = ['JWT_SECRET', 'PRIVATE_KEY', 'RPC_URL', 'CONTRACT_ADDRESS']
const missingVars = requiredVars.filter(varName => !config[varName])

if (missingVars.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVars.join(', ')}\n` +
    `Please check your .env file in the backend folder.`
  )
}

console.log('✅ Environment variables loaded successfully')
