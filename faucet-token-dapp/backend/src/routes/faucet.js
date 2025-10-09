import express from 'express'
import rateLimit from 'express-rate-limit'
import { verifyToken } from '../middleware/auth.js'
import {
  claimTokens,
  hasAddressClaimed,
  getTokenBalance,
  getFaucetUsers,
  getFaucetAmount,
  getTokenInfo
} from '../config/blockchain.js'
import { formatUnits } from 'viem'

const router = express.Router()

// Rate limiting para proteger el faucet
const claimLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 1, // 1 reclamo por hora por IP
  message: { error: 'Too many claim attempts, please try again later' }
})

// POST /api/faucet/claim - Reclamar tokens (Protegido)
router.post('/claim', verifyToken, claimLimiter, async (req, res, next) => {
  try {
    const userAddress = req.user.address

    console.log(`📥 Claim request from: ${userAddress}`)

    // Verificar si ya reclamó
    const hasClaimed = await hasAddressClaimed(userAddress)
    if (hasClaimed) {
      return res.status(400).json({
        error: 'Already claimed',
        message: 'This address has already claimed tokens'
      })
    }

    // Reclamar tokens
    console.log(`⏳ Processing claim for: ${userAddress}`)
    const result = await claimTokens(userAddress)

    console.log(`✅ Claim successful: ${result.txHash}`)

    res.json({
      success: true,
      txHash: result.txHash,
      blockNumber: result.blockNumber.toString(),
      message: 'Tokens claimed successfully!'
    })
  } catch (error) {
    console.error('Claim error:', error)
    
    if (error.message.includes('already claimed')) {
      return res.status(400).json({
        error: 'Already claimed',
        message: 'This address has already claimed tokens'
      })
    }

    next(error)
  }
})

// GET /api/faucet/status/:address - Obtener estado del faucet (Protegido)
router.get('/status/:address', verifyToken, async (req, res, next) => {
  try {
    const { address } = req.params

    // Verificar que el usuario solo pueda consultar su propia dirección
    if (address.toLowerCase() !== req.user.address.toLowerCase()) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You can only check your own address'
      })
    }

    // Obtener datos en paralelo
    const [hasClaimed, balance, users] = await Promise.all([
      hasAddressClaimed(address),
      getTokenBalance(address),
      getFaucetUsers()
    ])

    res.json({
      success: true,
      hasClaimed,
      balance: balance.toString(),
      balanceFormatted: formatUnits(balance, 18),
      users: users.length,
      usersList: users
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/faucet/info - Información general del faucet (Público)
router.get('/info', async (req, res, next) => {
  try {
    const [tokenInfo, faucetAmount, users] = await Promise.all([
      getTokenInfo(),
      getFaucetAmount(),
      getFaucetUsers()
    ])

    res.json({
      success: true,
      token: tokenInfo,
      faucetAmount: faucetAmount.toString(),
      faucetAmountFormatted: formatUnits(faucetAmount, 18),
      totalUsers: users.length,
      users
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/faucet/users - Lista de usuarios (Público)
router.get('/users', async (req, res, next) => {
  try {
    const users = await getFaucetUsers()

    res.json({
      success: true,
      total: users.length,
      users
    })
  } catch (error) {
    next(error)
  }
})

export default router
