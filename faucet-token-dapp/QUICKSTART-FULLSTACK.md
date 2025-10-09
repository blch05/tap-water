# 🚀 Guía de Inicio Rápido - Full Stack

## ✅ ¿Qué se ha creado?

**Backend Express con SIWE** + **Frontend React con Wagmi**

```
📦 Proyecto Full Stack FaucetToken
├── 🔙 Backend (Express + SIWE + Viem)
│   ├── Autenticación Sign-In with Ethereum
│   ├── API RESTful con JWT
│   ├── Interacción directa con blockchain
│   └── El backend paga el gas
│
└── 🎨 Frontend (React + Wagmi + Web3Modal)
    ├── Conexión de wallet
    ├── Flujo de autenticación SIWE
    ├── UI moderna con TailwindCSS
    └── Sin necesidad de ETH para usuarios
```

## 🏃 Inicio Rápido (5 minutos)

### Paso 1: Configurar Backend

```bash
cd backend
```

1. **Crear archivo `.env`**:
```bash
# Copia el ejemplo
cp .env.example .env
```

2. **Editar `.env`** con estos valores:

```env
# IMPORTANTE: Usa una wallet de PRUEBA, no tu wallet principal
PRIVATE_KEY=0xTU_PRIVATE_KEY_AQUI

# Ya configurado
RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
CONTRACT_ADDRESS=0x3e2117c19a921507ead57494bbf29032f33c7412

# Cambia esto por algo seguro
JWT_SECRET=mi_secreto_super_seguro_123456

# Configuración del servidor
PORT=3001
FRONTEND_URL=http://localhost:5173
```

**¿Cómo obtener una Private Key?**
1. Crea una wallet NUEVA en MetaMask (solo para pruebas)
2. Settings → Security & Privacy → Reveal Private Key
3. Cópiala (empieza con 0x)
4. Obtén ETH en Sepolia: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

3. **Iniciar backend**:
```bash
npm run dev
```

✅ Deberías ver:
```
🚀 Backend server running on http://localhost:3001
📡 Environment: development
🔗 Contract: 0x3e2117c19a921507ead57494bbf29032f33c7412
```

### Paso 2: Configurar Frontend

En **otra terminal**:

```bash
cd ..  # Volver a la raíz del proyecto
```

1. **Crear archivo `.env`** (si no existe):
```bash
cp .env.example .env
```

2. **Editar `.env`**:

```env
# Obtén uno gratis en: https://cloud.walletconnect.com
VITE_WALLETCONNECT_PROJECT_ID=TU_PROJECT_ID_AQUI

# URL del backend (ya configurado)
VITE_API_URL=http://localhost:3001/api
```

**¿Cómo obtener WalletConnect Project ID?**
1. Ve a: https://cloud.walletconnect.com
2. Regístrate gratis
3. Crea un nuevo proyecto
4. Copia el Project ID

3. **Iniciar frontend**:
```bash
npm run dev
```

✅ Deberías ver:
```
  VITE v7.1.7  ready in ...

  ➜  Local:   http://localhost:5173/
```

## 🎮 Usar la Aplicación

### 1. Abrir en el Navegador
```
http://localhost:5173
```

### 2. Conectar Wallet
- Click en "Conectar Wallet"
- Selecciona MetaMask
- Asegúrate de estar en **Sepolia Testnet**

### 3. Autenticar con SIWE
- Click en "🔐 Autenticar con SIWE"
- Leerás un mensaje de autenticación
- Firma el mensaje en MetaMask
- ¡Obtendrás un JWT token válido por 24h!

### 4. Reclamar Tokens
- Click en "🎁 Reclamar Tokens Gratis"
- El backend procesará la transacción
- **No necesitas ETH** - el backend paga el gas
- ¡Recibirás 1,000,000 tokens! 🎉

## 📊 Verificar que Todo Funciona

### Backend Health Check
```bash
curl http://localhost:3001/api/health
```

Deberías ver:
```json
{
  "status": "ok",
  "message": "FaucetToken Backend API",
  "timestamp": "..."
}
```

### Frontend
- Debería cargar sin errores
- Botón "Conectar Wallet" visible
- Información del token visible

## 🔍 Estructura de Terminales

Necesitas **2 terminales** corriendo simultáneamente:

```
Terminal 1 (Backend):
📁 faucet-token-dapp/backend
▶ npm run dev
✅ Running on http://localhost:3001

Terminal 2 (Frontend):
📁 faucet-token-dapp
▶ npm run dev
✅ Running on http://localhost:5173
```

## 🐛 Problemas Comunes

### Backend

**"Cannot find module"**
```bash
cd backend
npm install
```

**"Invalid private key"**
- Debe empezar con `0x`
- Debe tener 66 caracteres (0x + 64 hex)
- Usa una wallet de PRUEBA

**"Insufficient funds"**
- La wallet del backend necesita ETH en Sepolia
- Obtén gratis: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

**"Port 3001 already in use"**
- Cambia `PORT=3002` en backend/.env
- O mata el proceso que usa 3001

### Frontend

**"Connection refused to localhost:3001"**
- Verifica que el backend esté corriendo
- Verifica `VITE_API_URL` en .env

**"WalletConnect error"**
- Configura `VITE_WALLETCONNECT_PROJECT_ID` en .env
- Obtén uno en: https://cloud.walletconnect.com

**"Invalid signature"**
- Asegúrate de firmar el mensaje completo
- No canceles la firma

**"Token expired"**
- Autentica nuevamente (tokens expiran en 24h)

## 📝 Resumen de URLs

| Servicio | URL | Descripción |
|----------|-----|-------------|
| Frontend | http://localhost:5173 | Interfaz React |
| Backend | http://localhost:3001 | API Express |
| Health Check | http://localhost:3001/api/health | Verificar backend |
| Contrato | https://sepolia.etherscan.io/address/0x3e2117c19a921507ead57494bbf29032f33c7412 | Smart Contract |
| Sepolia Faucet | https://cloud.google.com/application/web3/faucet/ethereum/sepolia | Obtener ETH |
| WalletConnect | https://cloud.walletconnect.com | Project ID |

## 🎯 Flujo Completo

```
1. Usuario conecta wallet (MetaMask)
   ↓
2. Frontend solicita mensaje SIWE del backend
   ↓
3. Usuario firma mensaje con wallet
   ↓
4. Frontend envía firma al backend
   ↓
5. Backend verifica firma y genera JWT
   ↓
6. Frontend guarda JWT en localStorage
   ↓
7. Usuario hace clic en "Reclamar Tokens"
   ↓
8. Frontend envía request con JWT al backend
   ↓
9. Backend valida JWT y ejecuta transacción
   ↓
10. ¡Usuario recibe 1,000,000 tokens!
```

## 📚 Archivos Importantes

```
faucet-token-dapp/
├── backend/
│   ├── .env              ← CONFIGURAR AQUÍ
│   ├── src/server.js     ← Entry point backend
│   └── package.json
│
├── .env                  ← CONFIGURAR AQUÍ
├── src/
│   ├── services/api.ts   ← Cliente API
│   ├── hooks/useAuth.ts  ← Auth SIWE
│   └── components/       ← UI components
│
├── README-FULLSTACK.md   ← Documentación completa
└── QUICKSTART-FULLSTACK.md ← Este archivo
```

## 🎓 Para Probar

1. ✅ Conectar wallet
2. ✅ Autenticar con SIWE
3. ✅ Ver balance (debería ser 0)
4. ✅ Reclamar tokens
5. ✅ Ver balance actualizado (1,000,000)
6. ✅ Ver tu dirección en la lista de usuarios

## 💡 Tips

- **No cierres ninguna terminal** - necesitas ambas corriendo
- **Sepolia Testnet** - asegúrate de estar en la red correcta
- **JWT expira en 24h** - autentica de nuevo si expira
- **Una vez por dirección** - solo puedes reclamar una vez
- **Backend paga gas** - no necesitas ETH en tu wallet de usuario

## 🆘 ¿Necesitas Ayuda?

1. Lee el `README-FULLSTACK.md` para documentación completa
2. Lee el `backend/README.md` para detalles del backend
3. Revisa los logs en ambas terminales
4. Verifica que ambos servicios estén corriendo

---

**¡Disfruta tu dApp Full Stack con SIWE!** 🔐🚀

¿Todo funcionando? ¡Excelente! Ahora explora el código y aprende cómo funciona la autenticación Web3.
