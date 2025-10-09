export function errorHandler(err, req, res, next) {
  console.error('Error:', err)

  // Error de validación de SIWE
  if (err.message?.includes('Invalid signature')) {
    return res.status(401).json({
      error: 'Invalid signature',
      message: 'The signature verification failed'
    })
  }

  // Error de blockchain
  if (err.message?.includes('execution reverted')) {
    return res.status(400).json({
      error: 'Transaction failed',
      message: err.message
    })
  }

  // Error de rate limit
  if (err.status === 429) {
    return res.status(429).json({
      error: 'Too many requests',
      message: 'Please try again later'
    })
  }

  // Error genérico
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    message: err.message || 'Something went wrong'
  })
}
