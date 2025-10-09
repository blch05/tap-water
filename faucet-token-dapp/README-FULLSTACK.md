# FaucetToken dApp - Full Stack con SIWE 🔐

Sistema completo con frontend React y backend Express que implementa Sign-In with Ethereum (SIWE) para interactuar con el smart contract FaucetToken en Sepolia.

## 🎯 Arquitectura

```
┌─────────────┐        ┌──────────────┐        ┌─────────────┐
│   Frontend  │◄──────►│   Backend    │◄──────►│  Blockchain │
│   React +   │  REST  │  Express +   │  Viem  │   Sepolia   │
│    Wagmi    │  API   │    SIWE      │        │  Testnet    │
└─────────────┘        └──────────────┘        └─────────────┘
```

### Flujo de Autenticación

1. **Usuario conecta wallet** (MetaMask/WalletConnect)
2. **Frontend solicita mensaje SIWE** al backend
3. **Usuario firma mensaje** con su wallet
4. **Backend verifica firma** y genera JWT
5. **Frontend usa JWT** para endpoints protegidos
6. **Backend ejecuta transacciones** y paga el gas

## ✨ Características

### Backend (Express + SIWE)
- ✅ Autenticación Sign-In with Ethereum (SIWE)
- ✅ Generación y validación de JWT
- ✅ Interacción directa con blockchain (Viem)
- ✅ El backend paga el gas de las transacciones
- ✅ Rate limiting para prevenir abuso
- ✅ API RESTful con endpoints protegidos
- ✅ Validación de firmas criptográficas

### Frontend (React + Wagmi)
- ✅ Conexión de wallet con Web3Modal
- ✅ Flujo de autenticación SIWE
- ✅ Gestión de sesiones con JWT
- ✅ Comunicación con backend vía REST API
- ✅ UI moderna con TailwindCSS
- ✅ Notificaciones en tiempo real
- ✅ Sin necesidad de ETH para el usuario

## 🚀 Instalación Completa

### 1. Clonar el Repositorio

```bash
git clone <repo-url>
cd faucet-token-dapp
```

### 2. Configurar Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `backend/.env`:

```env
# Clave privada de la wallet que pagará el gas (wallet de prueba)
PRIVATE_KEY=0x...

# URL RPC de Sepolia
RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

# Dirección del contrato
CONTRACT_ADDRESS=0x3e2117c19a921507ead57494bbf29032f33c7412

# Secreto JWT (genera uno fuerte)
JWT_SECRET=tu_secreto_super_seguro_cambio_en_produccion

# Puerto
PORT=3001

# URL del frontend (CORS)
FRONTEND_URL=http://localhost:5173
```

**IMPORTANTE**: 
- Usa una wallet de prueba nueva, NUNCA tu wallet principal
- Asegúrate de tener ETH en Sepolia en esa wallet
- Obtén ETH gratis: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

Inicia el backend:

```bash
npm run dev
```

El backend estará en: http://localhost:3001

### 3. Configurar Frontend

En otra terminal:

```bash
cd faucet-token-dapp
npm install
cp .env.example .env
```

Edita `.env`:

```env
# WalletConnect Project ID (obtén en https://cloud.walletconnect.com)
VITE_WALLETCONNECT_PROJECT_ID=tu_project_id_aqui

# URL del Backend
VITE_API_URL=http://localhost:3001/api
```

Inicia el frontend:

```bash
npm run dev
```

El frontend estará en: http://localhost:5173

## 📱 Cómo Usar

### 1. Conectar Wallet
- Abre http://localhost:5173
- Haz clic en "Conectar Wallet"
- Selecciona MetaMask u otra wallet
- Asegúrate de estar en Sepolia Testnet

### 2. Autenticar con SIWE
- Haz clic en "🔐 Autenticar con SIWE"
- Lee y firma el mensaje en tu wallet
- Recibirás un JWT token (válido 24h)

### 3. Reclamar Tokens
- Una vez autenticado, haz clic en "Reclamar Tokens Gratis"
- El backend procesará la transacción
- ¡Recibirás 1,000,000 tokens!
- **NO necesitas ETH en tu wallet** - el backend paga el gas

## 🔐 Seguridad

### SIWE (Sign-In with Ethereum)
- Estándar EIP-4361 para autenticación Web3
- Mensajes únicos con nonces aleatorios
- Verificación criptográfica de firmas
- Sin exposición de claves privadas

### JWT Tokens
- Tokens firmados con HS256
- Expiración de 24 horas
- Incluyen address y chainId
- Validación en cada request protegido

### Rate Limiting
- Auth endpoints: 10 requests / 15 minutos
- Claim endpoint: 1 request / hora por IP
- Protección contra ataques de fuerza bruta

### CORS
- Configuración restrictiva
- Solo permite el frontend configurado
- Headers de seguridad apropiados

## 📡 API Endpoints

### Autenticación (Públicos)

#### `POST /api/auth/message`
Genera mensaje SIWE para firmar
```json
POST /api/auth/message
{ "address": "0x...", "chainId": 11155111 }

Response: { "message": "...", "success": true }
```

#### `POST /api/auth/signin`
Verifica firma y genera JWT
```json
POST /api/auth/signin
{ "message": "...", "signature": "0x..." }

Response: { "token": "eyJ...", "address": "0x...", "success": true }
```

### Faucet (Protegidos con JWT)

#### `POST /api/faucet/claim`
Reclama tokens (requiere Auth header)
```
Authorization: Bearer <jwt_token>

Response: { "success": true, "txHash": "0x...", "blockNumber": "..." }
```

#### `GET /api/faucet/status/:address`
Estado del faucet para una dirección
```
Authorization: Bearer <jwt_token>

Response: { "hasClaimed": false, "balance": "0", "users": 42, ... }
```

#### `GET /api/faucet/info` (Público)
Información general del faucet
```json
Response: {
  "token": { "name": "FaucetToken", "symbol": "FTKN" },
  "faucetAmount": "1000000",
  "totalUsers": 42,
  ...
}
```

## 🛠️ Tecnologías

### Backend
- **Express** - Framework web
- **SIWE** (siwe) - Sign-In with Ethereum
- **jsonwebtoken** - JWT tokens
- **Viem** - Interacciones Ethereum
- **express-rate-limit** - Rate limiting
- **CORS** - Configuración de origen

### Frontend
- **React 19** + TypeScript
- **Wagmi v2** - React hooks para Ethereum
- **Viem** - Cliente Ethereum
- **Web3Modal v3** - UI de wallet
- **TailwindCSS** - Estilos
- **React Hot Toast** - Notificaciones

## 📁 Estructura del Proyecto

```
faucet-token-dapp/
├── backend/
│   ├── src/
│   │   ├── server.js              # Entry point
│   │   ├── config/
│   │   │   └── blockchain.js      # Config blockchain + funciones
│   │   ├── middleware/
│   │   │   ├── auth.js           # Middleware JWT
│   │   │   └── errorHandler.js   # Manejo de errores
│   │   └── routes/
│   │       ├── auth.js           # Rutas de autenticación
│   │       └── faucet.js         # Rutas del faucet
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── src/
│   ├── components/
│   │   ├── WalletConnection.tsx  # Conexión + Auth SIWE
│   │   ├── TokenInfo.tsx         # Info del token (API)
│   │   ├── ClaimTokens.tsx       # Reclamar (API)
│   │   ├── UsersList.tsx         # Lista usuarios (API)
│   │   └── Layout.tsx
│   ├── hooks/
│   │   └── useAuth.ts            # Hook de autenticación SIWE
│   ├── services/
│   │   └── api.ts                # Cliente API REST
│   ├── config/
│   │   ├── wagmi.ts              # Config Wagmi
│   │   └── constants.ts          # Constantes
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── package.json
└── README.md
```

## 🐛 Troubleshooting

### Backend

**"Invalid private key"**
- Debe empezar con `0x`
- Debe tener 66 caracteres
- Usa una wallet de prueba

**"Insufficient funds"**
- La wallet del backend necesita ETH en Sepolia
- Obtén gratis: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

**"Port already in use"**
- Cambia el `PORT` en backend/.env
- O termina el proceso que usa el puerto 3001

### Frontend

**"Connection refused"**
- Verifica que el backend esté corriendo
- Verifica `VITE_API_URL` en .env
- Default: `http://localhost:3001/api`

**"WalletConnect error"**
- Configura `VITE_WALLETCONNECT_PROJECT_ID`
- Obtén uno gratis en: https://cloud.walletconnect.com

**"Invalid signature"**
- Asegúrate de firmar el mensaje completo
- No canceles la firma en la wallet

**"Token expired"**
- Los tokens JWT expiran en 24h
- Autentica nuevamente con SIWE

### General

**CORS Error**
- Verifica que `FRONTEND_URL` en backend/.env sea correcto
- Default: `http://localhost:5173`

**"Already claimed"**
- Solo puedes reclamar una vez por dirección
- Usa otra wallet si necesitas probar de nuevo

## 🎓 Para Estudiantes

Este proyecto enseña:

### Conceptos Backend
- ✅ Sign-In with Ethereum (SIWE)
- ✅ Autenticación con JWT
- ✅ APIs RESTful con Express
- ✅ Interacción con blockchain (Viem)
- ✅ Rate limiting y seguridad
- ✅ Manejo de claves privadas
- ✅ Middleware de autenticación

### Conceptos Frontend
- ✅ Conexión de wallets Web3
- ✅ Firma de mensajes
- ✅ Gestión de sesiones
- ✅ Comunicación con APIs
- ✅ Hooks personalizados de React
- ✅ Manejo de estados asíncronos

### Web3
- ✅ Smart contracts ERC20
- ✅ Transacciones en Ethereum
- ✅ Gas y costos
- ✅ Testnets (Sepolia)
- ✅ Autenticación descentralizada

## 📚 Recursos

- [SIWE Documentation](https://docs.login.xyz/)
- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Documentation](https://viem.sh/)
- [Web3Modal](https://docs.walletconnect.com/web3modal/about)
- [Express Documentation](https://expressjs.com/)
- [JWT Documentation](https://jwt.io/)

## 🔒 Producción

Para producción:

1. ✅ Variables de entorno seguras
2. ✅ HTTPS obligatorio
3. ✅ Redis para sesiones
4. ✅ Base de datos para histórico
5. ✅ Logging y monitoreo
6. ✅ Rate limiting ajustado
7. ✅ Backup de claves
8. ✅ Health checks
9. ✅ Docker containerization
10. ✅ CI/CD pipeline

---

**¡Full Stack dApp con SIWE lista para usar!** 🔐🚀

¿Preguntas? Revisa los README individuales de frontend y backend.
