# FaucetToken Backend API 🔐

Backend Node.js/Express con autenticación Sign-In with Ethereum (SIWE) para FaucetToken dApp.

## 🎯 Características

- ✅ **Autenticación SIWE** - Sign-In with Ethereum
- ✅ **JWT Tokens** - Sesiones seguras
- ✅ **Rate Limiting** - Protección contra abuso
- ✅ **Interacción Blockchain** - Viem para Ethereum
- ✅ **API RESTful** - Endpoints protegidos
- ✅ **Gestión de Gas** - El backend paga el gas

## 🚀 Instalación

```bash
cd backend
npm install
```

## ⚙️ Configuración

1. **Crea el archivo `.env`**:
```bash
cp .env.example .env
```

2. **Configura las variables de entorno**:

```env
# Clave privada de la wallet que pagará el gas
PRIVATE_KEY=0x...

# URL RPC de Sepolia
RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

# Dirección del contrato
CONTRACT_ADDRESS=0x3e2117c19a921507ead57494bbf29032f33c7412

# Secreto para JWT (genera uno seguro)
JWT_SECRET=tu_secreto_super_seguro_aqui

# Puerto del servidor
PORT=3001

# URL del frontend (para CORS)
FRONTEND_URL=http://localhost:5173
```

### 🔑 Obtener una Private Key

**IMPORTANTE**: Usa una wallet de prueba, NUNCA tu wallet principal.

1. Crea una nueva wallet en MetaMask
2. Exporta la private key (Settings > Security & Privacy > Reveal Private Key)
3. Asegúrate de tener ETH en Sepolia en esa wallet
4. Copia la private key al `.env`

## 🏃 Ejecutar

### Desarrollo (con auto-reload)
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor estará en: `http://localhost:3001`

## 📡 API Endpoints

### Autenticación

#### `POST /api/auth/message`
Genera un mensaje SIWE para firmar.

**Request:**
```json
{
  "address": "0x...",
  "chainId": 11155111
}
```

**Response:**
```json
{
  "message": "localhost:3001 wants you to sign in...",
  "success": true
}
```

#### `POST /api/auth/signin`
Verifica la firma y genera JWT.

**Request:**
```json
{
  "message": "localhost:3001 wants you to sign...",
  "signature": "0x..."
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "address": "0x...",
  "success": true
}
```

#### `GET /api/auth/verify`
Verifica si un token es válido.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "valid": true,
  "address": "0x..."
}
```

### Faucet (Protegidos)

Todos los endpoints de faucet requieren JWT en el header:
```
Authorization: Bearer <token>
```

#### `POST /api/faucet/claim`
Reclama tokens (1 vez por dirección).

**Response:**
```json
{
  "success": true,
  "txHash": "0x...",
  "blockNumber": "12345",
  "message": "Tokens claimed successfully!"
}
```

#### `GET /api/faucet/status/:address`
Obtiene el estado del faucet para una dirección.

**Response:**
```json
{
  "success": true,
  "hasClaimed": false,
  "balance": "0",
  "balanceFormatted": "0.0",
  "users": 42,
  "usersList": ["0x...", "0x..."]
}
```

#### `GET /api/faucet/info` (Público)
Información general del faucet.

**Response:**
```json
{
  "success": true,
  "token": {
    "name": "FaucetToken",
    "symbol": "FTKN"
  },
  "faucetAmount": "1000000000000000000000000",
  "faucetAmountFormatted": "1000000.0",
  "totalUsers": 42,
  "users": ["0x...", "0x..."]
}
```

#### `GET /api/faucet/users` (Público)
Lista de usuarios que han reclamado.

**Response:**
```json
{
  "success": true,
  "total": 42,
  "users": ["0x...", "0x..."]
}
```

### Health Check

#### `GET /api/health`
Verifica el estado del servidor.

**Response:**
```json
{
  "status": "ok",
  "message": "FaucetToken Backend API",
  "timestamp": "2025-10-08T..."
}
```

## 🔐 Seguridad

### Rate Limiting

- **Auth endpoints**: 10 requests cada 15 minutos
- **Claim endpoint**: 1 request por hora por IP

### JWT

- Tokens expiran en 24 horas
- Algoritmo: HS256
- Incluyen: address y chainId

### SIWE

- Mensajes expiran en 10 minutos
- Nonces aleatorios únicos
- Verificación de firma con `siwe` library

## 🛠️ Tecnologías

- **Express** - Framework web
- **SIWE** - Sign-In with Ethereum
- **jsonwebtoken** - Manejo de JWT
- **Viem** - Interacción con Ethereum
- **express-rate-limit** - Rate limiting
- **CORS** - Configuración de origen cruzado

## 📁 Estructura

```
backend/
├── src/
│   ├── server.js              # Entry point
│   ├── config/
│   │   └── blockchain.js      # Configuración blockchain y funciones
│   ├── middleware/
│   │   ├── auth.js           # Middleware de autenticación
│   │   └── errorHandler.js   # Manejo de errores
│   └── routes/
│       ├── auth.js           # Rutas de autenticación
│       └── faucet.js         # Rutas del faucet
├── .env.example              # Template de variables
└── package.json
```

## 🐛 Troubleshooting

### Error: "Invalid private key"
- Verifica que la private key esté en formato hexadecimal
- Debe empezar con `0x`
- Debe tener 66 caracteres (0x + 64 hex)

### Error: "Insufficient funds"
- La wallet del backend necesita ETH en Sepolia
- Obtén ETH gratis: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

### Error: "Address has already claimed"
- Esa dirección ya reclamó tokens
- Solo se permite 1 reclamo por dirección

### CORS Error
- Verifica que `FRONTEND_URL` en `.env` coincida con tu frontend
- Default: `http://localhost:5173`

## 📚 Recursos

- [SIWE Documentation](https://docs.login.xyz/)
- [Viem Documentation](https://viem.sh/)
- [Express Documentation](https://expressjs.com/)
- [JWT Documentation](https://jwt.io/)

## 🔒 Producción

Para producción, asegúrate de:

1. ✅ Usar variables de entorno seguras
2. ✅ Implementar HTTPS
3. ✅ Usar Redis para store de sesiones
4. ✅ Configurar rate limiting apropiado
5. ✅ Implementar logging y monitoreo
6. ✅ Usar base de datos para histórico
7. ✅ Implementar health checks
8. ✅ Configurar CORS restrictivo

---

**¡Backend seguro y listo para usar!** 🔐
