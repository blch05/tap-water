# 🚨 ACCIÓN REQUERIDA: Obtén ETH en Sepolia

## 💰 Tu Wallet del Backend

**Dirección**: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`

---

## ✅ Verifica tu Balance

### Opción 1: Etherscan
```
https://sepolia.etherscan.io/address/0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2
```

### Opción 2: Terminal
```powershell
curl "https://api-sepolia.etherscan.io/api?module=account&action=balance&address=0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2"
```

---

## 💧 Obtén ETH Gratis

### 🥇 Opción 1: Google Cloud (RECOMENDADO)
**Más rápido y confiable**

1. Ve a: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
2. Pega: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`
3. Click en "Get tokens"
4. Recibe: **0.05 ETH** (~100-200 transacciones)
5. Tiempo: ~1 minuto

---

### 🥈 Opción 2: Alchemy
1. Ve a: https://www.alchemy.com/faucets/ethereum-sepolia
2. Pega: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`
3. Click en "Send Me ETH"
4. Recibe: **0.1 ETH**
5. Tiempo: ~2 minutos

---

### 🥉 Opción 3: Sepolia PoW Faucet
**Requiere "minar" un poco (5-10 minutos)**

1. Ve a: https://sepolia-faucet.pk910.de/
2. Pega: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`
3. Start mining
4. Espera unos minutos
5. Recibe: **0.05-0.5 ETH** (depende del tiempo)

---

### 🆘 Opción 4: QuickNode
1. Ve a: https://faucet.quicknode.com/ethereum/sepolia
2. Crea cuenta gratis
3. Pega: `0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2`
4. Recibe: **0.1 ETH**

---

## 🎯 ¿Cuánto ETH Necesitas?

| Uso | ETH Requerido | Transacciones |
|-----|---------------|---------------|
| Testing básico | 0.01 ETH | ~20-50 tx |
| Desarrollo | 0.05 ETH | ~100-200 tx |
| Producción (testnet) | 0.1+ ETH | ~200-500 tx |

**Recomendado**: 0.05 ETH mínimo

---

## ⚠️ Sin ETH, Verás Este Error:

```
Error: insufficient funds for gas * price + value
```

o

```
Error: Insufficient funds for intrinsic transaction cost
```

---

## ✅ Una Vez que Tengas ETH

### 1. Verifica el balance:
```
https://sepolia.etherscan.io/address/0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2
```

### 2. Prueba la aplicación:
1. Abre: http://localhost:5173
2. Conecta tu wallet
3. Autentica con SIWE
4. **Reclama tokens** 🎉

### 3. Verifica la transacción:
```
Backend logs mostrarán:
Transaction sent: 0x...
Transaction confirmed in block 12345
```

---

## 📊 Monitoreo del Balance

### Ver transacciones en tiempo real:
```
https://sepolia.etherscan.io/address/0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2
```

### Alertas cuando el balance sea bajo:
Cuando tengas < 0.01 ETH, solicita más del faucet.

---

## 🔄 ¿Qué Hacer Cuando se Acabe el ETH?

1. Vuelve a solicitar del faucet
2. Algunos faucets permiten **1 request cada 24 horas**
3. Usa diferentes faucets si uno tiene cooldown
4. En producción: usa un servicio de gas station o una wallet dedicada

---

## 💡 Tips

1. **No compartas la private key** con nadie
2. **Esta es una testnet**, los tokens NO tienen valor real
3. **Guarda ETH de respaldo**: 0.1 ETH es suficiente para semanas
4. **Monitorea el balance** regularmente

---

## 🎉 ¡Listo!

Una vez que tengas ETH:
- ✅ Backend podrá ejecutar transacciones
- ✅ Usuarios podrán reclamar tokens gratis
- ✅ Tú NO pagas el gas (el backend lo paga)

**¡Ve por tu ETH ahora!** 🚀

---

### Links Rápidos:

🔗 Google Cloud Faucet: https://cloud.google.com/application/web3/faucet/ethereum/sepolia  
🔗 Alchemy Faucet: https://www.alchemy.com/faucets/ethereum-sepolia  
🔗 Sepolia PoW Faucet: https://sepolia-faucet.pk910.de/  
🔗 QuickNode Faucet: https://faucet.quicknode.com/ethereum/sepolia  

🔍 Verifica balance: https://sepolia.etherscan.io/address/0xDD10E006f2ECe06B2BA98b7Dbe53C043D3EBd6B2
