# ✅ Backend Iniciado Correctamente

## 🎯 Estado Actual

### ✅ Backend (Puerto 3001)
- **Estado**: ✅ CORRIENDO
- **URL**: http://localhost:3001
- **Contrato**: 0x3e2117c19a921507ead57494bbf29032f33c7412
- **Red**: Sepolia Testnet

### ⚠️ Próximos Pasos Necesarios

#### 1. Verificar que tu wallet del backend tenga ETH

Tu wallet del backend es:
```
Address: [Necesitas derivarla de tu PRIVATE_KEY]
```

**Para obtener la dirección:**
```powershell
node -e "const {privateKeyToAccount} = require('viem/accounts'); console.log('Address:', privateKeyToAccount('0x523adf94dfcf3286e9574de0b8bf17f150f245172d297dcd4d8189de07316296').address)"
```

**Luego obtén ETH gratis:**
1. Ve a: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
2. Pega tu dirección
3. Solicita ETH (necesario para pagar gas de transacciones)

#### 2. Configurar WalletConnect Project ID (Opcional para mejorar UX)

Los errores de Web3Modal que ves (403 Forbidden) son porque falta el WalletConnect Project ID.

**Para obtenerlo:**
1. Ve a: https://cloud.walletconnect.com
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto
4. Copia el Project ID

**Edita el archivo:** `.env` (en la raíz del proyecto, no en backend)
```env
VITE_WALLETCONNECT_PROJECT_ID=tu_project_id_aqui
```

Si no lo configuras, la app funcionará pero algunos errores aparecerán en la consola.

---

## 🚀 Cómo Probar la Aplicación

### 1. Asegúrate de tener el backend corriendo
```powershell
cd backend
npm run dev
```

Deberías ver:
```
🚀 Backend server running on http://localhost:3001
📡 Environment: development
🔗 Contract: 0x3e2117c19a921507ead57494bbf29032f33c7412
```

### 2. En otra terminal, inicia el frontend
```powershell
npm run dev
```

### 3. Abre el navegador
Ve a: http://localhost:5173

### 4. Conecta tu wallet
- Click en "Connect Wallet"
- Selecciona MetaMask (o tu wallet preferida)
- Conecta con Sepolia testnet

### 5. Autentica con SIWE
- Click en "Autenticar con SIWE"
- Firma el mensaje en tu wallet
- Verás un mensaje verde: "Autenticación exitosa"

### 6. Reclama tokens
- Click en "Reclamar Tokens Gratis"
- **NO necesitas ETH en tu wallet frontend** (el backend paga el gas)
- Espera ~15-30 segundos
- Verás "Tokens reclamados exitosamente"

---

## 🐛 Errores Actuales en la Consola (No Críticos)

### ❌ `ERR_CONNECTION_REFUSED` - http://localhost:3001
**Estado**: ✅ RESUELTO - El backend ya está corriendo

### ⚠️ Web3Modal 403 Errors
**Causa**: Falta `VITE_WALLETCONNECT_PROJECT_ID` en el archivo `.env`
**Impacto**: Bajo - La app funciona, pero algunos íconos de wallets no se cargan
**Solución**: Opcional - Configura el Project ID de WalletConnect

### ⚠️ ERR_BLOCKED_BY_ADBLOCKER
**Causa**: Tu adblocker está bloqueando servicios de analytics
**Impacto**: Ninguno - Solo analytics, no afecta funcionalidad
**Solución**: Ignóralo o desactiva adblocker en localhost

### ⚠️ `metadata.url` differs from actual page url
**Causa**: La configuración de WalletConnect usa https://faucet-token.app pero estás en localhost
**Impacto**: Ninguno - Solo un warning
**Solución**: Ignóralo en desarrollo

---

## 📋 Checklist Final

- [x] Backend instalado y configurado
- [x] Private key configurada en `backend/.env`
- [x] Backend corriendo en puerto 3001
- [ ] Wallet del backend tiene ETH en Sepolia (**IMPORTANTE**)
- [ ] WalletConnect Project ID configurado (opcional)
- [ ] Frontend corriendo en puerto 5173
- [ ] Wallet de usuario conectada a Sepolia
- [ ] Usuario autenticado con SIWE
- [ ] Tokens reclamados exitosamente

---

## 🔍 Comandos Útiles

### Ver logs del backend
```powershell
# El backend ya muestra logs en tiempo real con --watch
# Cada vez que hagas un cambio, se reiniciará automáticamente
```

### Verificar que el backend responde
```powershell
# En PowerShell
Invoke-WebRequest http://localhost:3001/api/health | Select-Object -Expand Content
```

### Detener todos los procesos de Node.js
```powershell
Stop-Process -Name node -Force
```

### Reiniciar el backend
```powershell
cd backend
npm run dev
```

---

## 🎓 Flujo Completo del Sistema

```
┌─────────────────┐
│  Usuario        │
│  (Frontend)     │
└────────┬────────┘
         │
         │ 1. Conecta wallet (Wagmi + Web3Modal)
         │
         ▼
┌─────────────────┐
│  WalletConnect  │ ← Solo para UI de conexión
│  + MetaMask     │
└────────┬────────┘
         │
         │ 2. Firma mensaje SIWE
         │
         ▼
┌─────────────────┐
│  Frontend       │
│  React + Vite   │
└────────┬────────┘
         │
         │ 3. POST /api/auth/signin (envía firma)
         │
         ▼
┌─────────────────┐
│  Backend        │ ← Express + SIWE
│  (Puerto 3001)  │
└────────┬────────┘
         │
         │ 4. Valida firma → Genera JWT
         │
         ▼
┌─────────────────┐
│  Frontend       │
│  Guarda JWT     │
└────────┬────────┘
         │
         │ 5. POST /api/faucet/claim (con JWT)
         │
         ▼
┌─────────────────┐
│  Backend        │
│  Verifica JWT   │
└────────┬────────┘
         │
         │ 6. Ejecuta transacción (backend paga gas)
         │
         ▼
┌─────────────────┐
│  Blockchain     │ ← Sepolia Testnet
│  FaucetToken    │
└─────────────────┘
         │
         │ 7. Tokens transferidos
         │
         ▼
┌─────────────────┐
│  Usuario        │
│  Recibe tokens  │
└─────────────────┘
```

---

## 💡 Notas Importantes

1. **El backend DEBE tener ETH** para pagar el gas de las transacciones
2. **El frontend NO necesita ETH** - Solo para conectar y firmar mensajes
3. **Cada usuario puede reclamar solo 1 vez** (el contrato lo valida)
4. **Los tokens de Sepolia NO tienen valor real**
5. **El JWT expira en 24 horas** - Después debes volver a autenticarte

---

¿Todo claro? ¡Ahora solo falta verificar que tu wallet del backend tenga ETH y ya podrás probar toda la aplicación! 🚀
