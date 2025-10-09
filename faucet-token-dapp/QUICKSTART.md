## 🚀 Inicio Rápido - FaucetToken dApp

### ✅ Tu aplicación ya está corriendo en: http://localhost:5173

> **Nota**: TailwindCSS v4 está configurado correctamente con `@tailwindcss/postcss`

### 🔧 Configuración Pendiente

**IMPORTANTE**: Antes de usar la aplicación, necesitas configurar tu WalletConnect Project ID:

1. **Obtén un Project ID gratis**:
   - Ve a: https://cloud.walletconnect.com
   - Regístrate gratis
   - Crea un nuevo proyecto
   - Copia el Project ID

2. **Crea un archivo `.env` en la raíz del proyecto**:
   ```bash
   # Copia el archivo .env.example
   cp .env.example .env
   ```

3. **Edita el archivo `.env` y pega tu Project ID**:
   ```
   VITE_WALLETCONNECT_PROJECT_ID=tu-project-id-aqui
   ```

4. **Reinicia el servidor** (Ctrl+C y luego `npm run dev`)

### 📱 Pasos para usar la dApp

1. **Abre tu navegador** en http://localhost:5173

2. **Instala MetaMask** (si no lo tienes):
   - Descarga desde: https://metamask.io

3. **Conecta a Sepolia Testnet**:
   - Abre MetaMask
   - Cambia la red a "Sepolia Test Network"
   - Si no la ves, activa "Show test networks" en configuración

4. **Obtén ETH en Sepolia** (necesario para pagar gas):
   - Ve a: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
   - Pega tu dirección de MetaMask
   - Reclama ETH gratis (tarda ~30 segundos)

5. **Usa la dApp**:
   - Haz clic en "Conectar Wallet"
   - Acepta la conexión en MetaMask
   - Haz clic en "Reclamar Tokens Gratis"
   - Confirma la transacción
   - ¡Espera unos segundos y recibe 1,000,000 tokens! 🎉

### 🎯 Características de la App

- **Conexión de Wallet**: Web3Modal con soporte para múltiples wallets
- **Reclamar Tokens**: 1,000,000 tokens gratis (una vez por dirección)
- **Balance en Tiempo Real**: Se actualiza cada 5 segundos
- **Lista de Usuarios**: Ve quién más ha reclamado tokens
- **Información del Token**: Detalles completos del contrato

### 📦 Smart Contract

- **Red**: Sepolia Testnet
- **Dirección**: `0x3e2117c19a921507ead57494bbf29032f33c7412`
- **Ver en Etherscan**: https://sepolia.etherscan.io/address/0x3e2117c19a921507ead57494bbf29032f33c7412

### 🛠️ Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

### 🐛 Problemas Comunes

**Error de WalletConnect**:
- Verifica que configuraste el Project ID en `.env`
- Reinicia el servidor después de crear el archivo `.env`

**"Wrong Network"**:
- Asegúrate de estar en Sepolia Testnet en MetaMask
- Chain ID debe ser 11155111

**"Insufficient Funds"**:
- Necesitas ETH en Sepolia para pagar gas
- Obtén ETH gratis del faucet de Google Cloud

**"Already Claimed"**:
- Solo puedes reclamar una vez por dirección
- Usa otra cuenta de MetaMask si necesitas más tokens

### 📚 Archivos Importantes

```
faucet-token-dapp/
├── src/
│   ├── components/              # Componentes UI
│   │   ├── WalletConnection.tsx # Conexión de wallet
│   │   ├── TokenInfo.tsx        # Información del token
│   │   ├── ClaimTokens.tsx      # Reclamar tokens
│   │   ├── UsersList.tsx        # Lista de usuarios
│   │   └── Layout.tsx           # Layout principal
│   ├── hooks/
│   │   └── useFaucetContract.ts # Hooks del contrato
│   ├── config/
│   │   ├── wagmi.ts            # Configuración Wagmi/Web3Modal
│   │   └── constants.ts         # ABI y constantes
│   ├── App.tsx                  # App principal
│   └── main.tsx                 # Entry point
├── .env.example                 # Ejemplo de variables de entorno
├── README.md                    # Documentación completa
└── SETUP.md                     # Guía de configuración
```

### 🎓 Aprende Más

- **Wagmi**: https://wagmi.sh/
- **Viem**: https://viem.sh/
- **Web3Modal**: https://docs.walletconnect.com/web3modal/about
- **Ethereum Docs**: https://ethereum.org/en/developers/

---

¡Disfruta construyendo con Web3! 🚀
