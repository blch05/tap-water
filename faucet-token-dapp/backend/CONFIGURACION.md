## ⚠️ CONFIGURACIÓN REQUERIDA DEL BACKEND ⚠️

El backend **NO PUEDE INICIAR** sin una configuración válida del archivo `.env`.

### 🔑 Paso 1: Obtener una Private Key de Prueba

**IMPORTANTE**: Usa una wallet **NUEVA** solo para desarrollo, NUNCA tu wallet principal.

#### Opción A: Crear una nueva wallet en MetaMask

1. Abre MetaMask
2. Click en el icono de cuenta (arriba a la derecha)
3. "Create Account" o "Crear Cuenta"
4. Dale un nombre (ej: "Faucet Backend Dev")
5. Click en los 3 puntos → "Account Details" → "Show private key"
6. Ingresa tu contraseña de MetaMask
7. **Copia la private key** (debe empezar con `0x`)

#### Opción B: Generar una wallet con Node.js

```bash
node -e "console.log('0x' + require('crypto').randomBytes(32).toString('hex'))"
```

Esto generará algo como:
```
0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890
```

### 💰 Paso 2: Obtener ETH en Sepolia

La wallet del backend necesita ETH en Sepolia para pagar el gas de las transacciones.

1. Ve a: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
2. Pega la **dirección pública** de tu wallet (no la private key)
3. Solicita ETH gratis
4. Espera ~30 segundos

Para obtener la dirección pública desde la private key:
```bash
# En MetaMask: Copia la dirección (0x...) desde el botón de copiar
# O usa este comando:
node -e "const {privateKeyToAccount} = require('viem/accounts'); console.log(privateKeyToAccount('TU_PRIVATE_KEY_AQUI').address)"
```

### ⚙️ Paso 3: Configurar el archivo .env

Edita el archivo `backend/.env` y reemplaza:

```env
PRIVATE_KEY=0xTU_PRIVATE_KEY_AQUI_CON_66_CARACTERES
```

Por tu private key real. Ejemplo:
```env
PRIVATE_KEY=0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890
```

### ✅ Paso 4: Verificar la configuración

Ejecuta:
```bash
npm run dev
```

Deberías ver:
```
🚀 Backend server running on http://localhost:3001
📡 Environment: development
🔗 Contract: 0x3e2117c19a921507ead57494bbf29032f33c7412
```

### 🐛 Errores Comunes

#### "Cannot read properties of undefined (reading 'slice')"
- **Causa**: PRIVATE_KEY no está configurada o es inválida
- **Solución**: Verifica que hayas copiado correctamente la private key en `.env`
- Debe empezar con `0x`
- Debe tener exactamente 66 caracteres (0x + 64 caracteres hex)

#### "Insufficient funds" al reclamar tokens
- **Causa**: La wallet del backend no tiene ETH en Sepolia
- **Solución**: Obtén ETH gratis del faucet de Google Cloud

#### "Invalid private key format"
- **Causa**: La private key no está en el formato correcto
- **Solución**: Debe ser una string hexadecimal de 64 caracteres precedida por `0x`

### 📋 Checklist

- [ ] Tengo una wallet de PRUEBA (no mi wallet principal)
- [ ] Copié la private key correctamente al archivo `.env`
- [ ] La private key empieza con `0x` y tiene 66 caracteres
- [ ] Obtuve ETH en Sepolia para esa wallet
- [ ] El archivo `.env` está guardado
- [ ] Ejecuté `npm run dev` sin errores

### 🔒 Seguridad

- ✅ Usa SOLO wallets de prueba
- ✅ NUNCA compartas tu private key
- ✅ NUNCA subas el archivo `.env` a Git (ya está en `.gitignore`)
- ✅ Los tokens en Sepolia NO tienen valor real

---

**Una vez configurado, el backend se encargará de:**
- ✅ Autenticar usuarios con SIWE
- ✅ Generar JWT tokens
- ✅ Ejecutar transacciones en la blockchain
- ✅ Pagar el gas de las transacciones

**¡El frontend NO necesita ETH porque el backend paga todo!** 🎉
