# 🔧 Fix: Error "unknown account" en Viem

## ❌ Error Original

```
Missing or invalid parameters.
Details: unknown account

URL: https://ethereum-sepolia-rpc.publicnode.com
Request body: {"method":"eth_sendTransaction",...}
```

---

## 🔍 Causa del Problema

El error ocurría porque **Viem estaba intentando usar `eth_sendTransaction` en lugar de `eth_sendRawTransaction`**.

### ¿Por qué sucedía esto?

En el código anterior:
```javascript
// ❌ FORMA INCORRECTA
const { request } = await publicClient.simulateContract({
  address: CONTRACT_ADDRESS,
  abi: FAUCET_TOKEN_ABI,
  functionName: 'claimTokens',
  account: account.address  // Solo la dirección, no la cuenta completa
})

const hash = await walletClient.writeContract(request)
```

**Problema**: 
- `simulateContract` recibía solo `account.address` (la dirección como string)
- Esto generaba un `request` que no incluía la private key
- Al ejecutar `writeContract(request)`, Viem intentaba `eth_sendTransaction`
- `eth_sendTransaction` requiere que el RPC node maneje las claves (como MetaMask)
- Pero un RPC público NO tiene acceso a tu private key → **ERROR**

---

## ✅ Solución Implementada

```javascript
// ✅ FORMA CORRECTA
export async function claimTokens(userAddress) {
  try {
    // Verificar si ya reclamó
    const hasClaimed = await hasAddressClaimed(userAddress)
    if (hasClaimed) {
      throw new Error('Address has already claimed tokens')
    }

    // Ejecutar transacción directamente con walletClient
    const hash = await walletClient.writeContract({
      address: config.CONTRACT_ADDRESS,
      abi: FAUCET_TOKEN_ABI,
      functionName: 'claimTokens',
      args: []
    })

    console.log(`Transaction sent: ${hash}`)

    // Esperar confirmación
    const receipt = await publicClient.waitForTransactionReceipt({ hash })

    return {
      success: true,
      txHash: hash,
      blockNumber: receipt.blockNumber.toString(),
      status: receipt.status
    }
  } catch (error) {
    console.error('Error claiming tokens:', error)
    throw error
  }
}
```

**¿Qué cambió?**
1. **Eliminamos `simulateContract`**: Ya no es necesario en este caso
2. **Usamos `walletClient.writeContract` directamente**: El `walletClient` ya tiene la cuenta configurada con la private key
3. **Viem usa `eth_sendRawTransaction`**: Firma la transacción localmente y envía la tx firmada al RPC

---

## 🔑 Conceptos Clave

### eth_sendTransaction vs eth_sendRawTransaction

| Método | ¿Quién firma? | Uso |
|--------|---------------|-----|
| `eth_sendTransaction` | El nodo RPC | MetaMask, Infura con API key, nodos propios |
| `eth_sendRawTransaction` | Tu aplicación | RPCs públicos, backends con private key |

### Configuración del WalletClient

```javascript
// ✅ CORRECTO - Con la cuenta completa
const account = privateKeyToAccount(config.PRIVATE_KEY)

export const walletClient = createWalletClient({
  account,  // Objeto Account completo (address + privateKey)
  chain: sepolia,
  transport: http(config.RPC_URL)
})
```

Cuando configuras el `walletClient` con `account` (no solo `account.address`):
- Viem tiene acceso a la private key
- Puede firmar transacciones localmente
- Usa `eth_sendRawTransaction` automáticamente

---

## 🎯 Flujo de una Transacción

### Con walletClient.writeContract (Correcto):

```
1. walletClient.writeContract({...})
2. Viem construye la transacción
3. Viem obtiene nonce, gasPrice, etc.
4. Viem FIRMA la transacción con la private key (local)
5. Viem envía la tx firmada con eth_sendRawTransaction
6. RPC publica la transacción en la blockchain
7. Retorna el hash de la transacción
```

### Con simulateContract → writeContract (Anterior):

```
1. publicClient.simulateContract({account: address})
2. RPC simula la transacción (sin firmar)
3. Retorna un "request" object
4. walletClient.writeContract(request)
5. Viem intenta eth_sendTransaction ❌
6. ERROR: RPC público no tiene la private key
```

---

## 🛠️ Mejores Prácticas

### ✅ Buenas Prácticas:

1. **Usa `walletClient.writeContract` directamente** cuando tengas la private key
2. **Configura `account` en el walletClient**, no uses solo `account.address`
3. **Usa `simulateContract` para testing/preview**, no para producción
4. **Maneja errores específicos** (insufficient funds, gas too low, etc.)

### ❌ Evita:

1. No uses `eth_sendTransaction` con RPCs públicos
2. No pases solo `account.address` a `simulateContract` si vas a ejecutar después
3. No asumas que `simulateContract` firma transacciones

---

## 📊 Estado Actual

### ✅ Funcionando Correctamente:

```javascript
// Backend tiene la private key
const account = privateKeyToAccount(config.PRIVATE_KEY)

// walletClient configurado con cuenta completa
export const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http(config.RPC_URL)
})

// writeContract firma localmente y usa eth_sendRawTransaction
const hash = await walletClient.writeContract({
  address: config.CONTRACT_ADDRESS,
  abi: FAUCET_TOKEN_ABI,
  functionName: 'claimTokens',
  args: []
})
```

---

## 🧪 Cómo Probar

### 1. Verifica que el backend esté corriendo:
```
http://localhost:3001/api/health
```

### 2. En el frontend (http://localhost:5173):
- Conecta tu wallet
- Autentica con SIWE
- Click en "Reclamar Tokens Gratis"

### 3. Verifica los logs del backend:
```
Transaction sent: 0x...
Transaction confirmed in block 12345
```

### 4. Verifica en Etherscan:
```
https://sepolia.etherscan.io/tx/0x...
```

---

## ⚠️ Recordatorios

### La wallet del backend NECESITA ETH:
- **Dirección**: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`
- **Obtén ETH gratis**: https://cloud.google.com/application/web3/faucet/ethereum/sepolia

### Sin ETH verás este error:
```
Error: insufficient funds for gas * price + value
```

---

## 📚 Recursos

- [Viem - writeContract](https://viem.sh/docs/contract/writeContract)
- [Viem - WalletClient](https://viem.sh/docs/clients/wallet)
- [Ethereum JSON-RPC](https://ethereum.org/en/developers/docs/apis/json-rpc/)

---

## 🎉 Problema Resuelto

✅ Backend ahora firma transacciones correctamente  
✅ Usa `eth_sendRawTransaction` con RPCs públicos  
✅ No requiere que el RPC tenga la private key  
✅ Transacciones funcionan correctamente  

¡Listo para reclamar tokens! 🚀
