# Instrucciones de Configuración

## 🔑 Paso Importante: Configurar WalletConnect Project ID

Antes de ejecutar la aplicación, **DEBES** configurar tu WalletConnect Project ID:

### 1. Obtén tu Project ID gratuito

1. Ve a: https://cloud.walletconnect.com
2. Crea una cuenta gratuita
3. Haz clic en "Create New Project"
4. Dale un nombre a tu proyecto (ej: "FaucetToken dApp")
5. Copia el **Project ID** que aparece

### 2. Configura el Project ID en el código

Abre el archivo: `src/config/wagmi.ts`

Reemplaza esta línea:
```typescript
const projectId = 'YOUR_PROJECT_ID'
```

Con tu Project ID real:
```typescript
const projectId = 'abc123def456...' // Tu Project ID aquí
```

### 3. Listo para iniciar

```bash
npm run dev
```

## 📱 Recursos Útiles

- **Sepolia Faucet (para obtener ETH)**: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
- **Contrato FaucetToken**: https://sepolia.etherscan.io/address/0x3e2117c19a921507ead57494bbf29032f33c7412
- **WalletConnect Cloud**: https://cloud.walletconnect.com

## ⚠️ Troubleshooting

Si ves un error relacionado con WalletConnect:
- Verifica que hayas configurado el Project ID correctamente
- Asegúrate de que no haya comillas extra o espacios
- El Project ID debe ser una cadena alfanumérica válida
