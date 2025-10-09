# FaucetToken dApp 🚰

Una aplicación descentralizada (dApp) React para interactuar con el smart contract FaucetToken en la red de prueba Ethereum Sepolia.

## 🎯 Características

- ✅ **Conexión de Wallet**: Soporte para MetaMask y otros wallets compatibles via Web3Modal
- ✅ **Reclamar Tokens**: Obtén 1,000,000 tokens gratis (una vez por dirección)
- ✅ **Verificación de Estado**: Comprueba si ya reclamaste tokens
- ✅ **Balance de Tokens**: Visualiza tu balance en tiempo real
- ✅ **Lista de Usuarios**: Ve todas las direcciones que han interactuado con el faucet
- ✅ **Información del Token**: Detalles completos del contrato y supply

## 🛠️ Tecnologías

- **React 19** + **TypeScript**
- **Vite** - Build tool ultra rápido
- **Wagmi v2** - Hooks React para Ethereum
- **Viem** - Librería TypeScript para interacciones Ethereum
- **Web3Modal v3** - UI para conexión de wallets
- **TailwindCSS** - Estilos modernos y responsivos
- **React Hot Toast** - Notificaciones elegantes

## 📋 Requisitos Previos

1. **Node.js** (v18 o superior)
2. **MetaMask** u otra wallet compatible instalada en tu navegador
3. **ETH en Sepolia** para pagar gas (obtén gratis del [faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia))
4. **WalletConnect Project ID** (obtén uno gratis en [WalletConnect Cloud](https://cloud.walletconnect.com))

## 🚀 Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar WalletConnect Project ID

Abre el archivo `src/config/wagmi.ts` y reemplaza `YOUR_PROJECT_ID`:

```typescript
const projectId = 'TU_PROJECT_ID_AQUI'
```

Para obtener un Project ID:
1. Ve a https://cloud.walletconnect.com
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto
4. Copia el Project ID

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📱 Cómo Usar la dApp

### 1. Conectar Wallet
- Haz clic en "Conectar Wallet"
- Selecciona tu wallet (MetaMask, WalletConnect, etc.)
- Asegúrate de estar en la red **Sepolia Testnet**

### 2. Obtener ETH para Gas
- Necesitas un poco de ETH en Sepolia para pagar el gas de las transacciones
- Visita: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
- Ingresa tu dirección y reclama ETH gratis

### 3. Reclamar Tokens
- Una vez conectado, verás el botón "Reclamar Tokens Gratis"
- Haz clic y confirma la transacción en tu wallet
- Espera la confirmación en la blockchain
- ¡Recibirás 1,000,000 tokens! 🎉

### 4. Ver tu Balance
- Tu balance se actualiza automáticamente cada 5 segundos
- Puedes ver los detalles del token en la sección "Información del Token"

### 5. Explorar Usuarios
- La sección "Usuarios del Faucet" muestra todas las direcciones que han reclamado tokens
- Puedes hacer clic en cualquier dirección para ver más detalles en Etherscan

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 📝 Estructura del Proyecto

```
faucet-token-dapp/
├── src/
│   ├── components/          # Componentes React
│   │   ├── WalletConnection.tsx
│   │   ├── TokenInfo.tsx
│   │   ├── ClaimTokens.tsx
│   │   ├── UsersList.tsx
│   │   └── Layout.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useFaucetContract.ts
│   ├── config/             # Configuración
│   │   ├── wagmi.ts       # Configuración Wagmi y Web3Modal
│   │   └── constants.ts   # Constantes y ABI del contrato
│   ├── App.tsx            # Componente principal
│   └── main.tsx           # Entry point
├── package.json
└── vite.config.ts
```

## 🔐 Smart Contract

- **Red**: Sepolia Testnet
- **Dirección**: `0x3e2117c19a921507ead57494bbf29032f33c7412`
- **Explorador**: [Ver en Etherscan](https://sepolia.etherscan.io/address/0x3e2117c19a921507ead57494bbf29032f33c7412)

### Funciones Principales

#### Faucet
- `claimTokens()` - Reclama 1,000,000 tokens
- `hasAddressClaimed(address)` - Verifica si una dirección ya reclamó
- `getFaucetUsers()` - Obtiene lista de usuarios
- `getFaucetAmount()` - Cantidad de tokens por reclamo

#### ERC20
- `balanceOf(address)` - Balance de una dirección
- `transfer(address, uint256)` - Transferir tokens
- `approve(address, uint256)` - Aprobar gasto de tokens
- `allowance(address, address)` - Verificar allowance

## 🎨 Características Técnicas

### Manejo de Estados
- Estados de carga durante transacciones
- Manejo robusto de errores
- Confirmaciones de transacciones
- Validaciones de red y condiciones

### UX/UI
- Diseño moderno y responsivo
- Notificaciones en tiempo real
- Feedback visual de transacciones
- Enlaces directos a Etherscan
- Animaciones suaves

### Web3 Best Practices
- Cache optimizado con React Query
- Refetch automático de datos
- Manejo de cambios de red
- Desconexión segura de wallet

## 🐛 Resolución de Problemas

### "Wrong Network"
- Asegúrate de estar conectado a Sepolia Testnet
- Chain ID debe ser: 11155111

### "Insufficient Funds"
- Necesitas ETH en Sepolia para pagar gas
- Obtén ETH gratis del faucet de Google Cloud

### "Already Claimed"
- Solo puedes reclamar una vez por dirección
- Usa otra dirección si necesitas más tokens

### Transacción Pendiente
- Las transacciones en Sepolia pueden tardar unos segundos
- Verifica el estado en Etherscan usando el hash de la transacción

## 📚 Recursos Adicionales

- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Documentation](https://viem.sh/)
- [Web3Modal Documentation](https://docs.walletconnect.com/web3modal/about)
- [Ethereum Developer Docs](https://ethereum.org/en/developers/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/)
- [Sepolia Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)

## 🎓 Para Estudiantes

Este proyecto es ideal para:
- Aprender desarrollo Web3
- Entender integración de wallets
- Practicar con smart contracts
- Explorar el ecosistema Ethereum

---

**Nota**: Este es un proyecto educativo en testnet. Los tokens no tienen valor real y la aplicación debe usarse solo con fines de aprendizaje.

¡Construido con ❤️ para aprender Web3!
