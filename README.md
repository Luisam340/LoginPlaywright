# Automatización de Salesforce con Playwright

Este proyecto automatiza pruebas en Salesforce usando Playwright, incluyendo la creación de Leads **sin necesidad de autenticación de dos factores (2FA)** en cada ejecución.

## 🔑 Solución al problema de 2FA

El proyecto usa **Storage State** de Playwright para guardar la sesión de autenticación. Esto significa:
- ✅ Solo necesitas hacer login **una vez**
- ✅ Las pruebas subsecuentes usan la sesión guardada
- ✅ No se requiere 2FA en cada ejecución
- ✅ Usa Security Token de Salesforce para mayor seguridad

## 📋 Requisitos previos

1. Node.js instalado (v18 o superior)
2. Una cuenta de Salesforce (Developer o Sandbox recomendado)
3. Security Token de Salesforce (opcional pero recomendado)

### Cómo obtener tu Security Token de Salesforce

El Security Token evita que Salesforce pida 2FA:

1. Inicia sesión en Salesforce
2. Ve a **Setup** (Configuración)
3. En la búsqueda rápida, busca **"Reset My Security Token"**
4. Haz clic en **"Reset Security Token"**
5. Recibirás el token por email
6. **Importante**: El Security Token se concatena con tu contraseña

## 🚀 Instalación

1. Clona el repositorio o descarga los archivos

2. Instala las dependencias:
```bash
npm install
```

3. Instala los navegadores de Playwright:
```bash
npx playwright install
```

## ⚙️ Configuración

1. Crea un archivo `.env` en la raíz del proyecto (copia `.env.example`):
```bash
cp .env.example .env
```

2. Edita el archivo `.env` con tus credenciales:
```env
USERNAME=tu_usuario@salesforce.com
PASSWORD=tu_contraseña
SECURITY_TOKEN=tu_security_token_aqui
```

**Nota importante**: Si usas Security Token, la autenticación será:
- Usuario: `tu_usuario@salesforce.com`
- Contraseña efectiva: `tu_contraseña` + `tu_security_token`

El script de autenticación ya concatena automáticamente el token con tu contraseña.

## 📝 Estructura del proyecto

```
LoginPlaywright/
├── src/
│   └── pages/
│       ├── LoginPage.ts      # Página de login
│       ├── HomePage.ts        # Página principal
│       └── LeadPage.ts        # Página para crear Leads
├── tests/
│   ├── auth.setup.ts                 # Setup de autenticación (se ejecuta primero)
│   ├── login.salesforce.spec.ts      # Test de login
│   └── create.lead.spec.ts           # Test para crear Leads
├── playwright/
│   └── .auth/
│       └── user.json          # Sesión guardada (se genera automáticamente)
├── .env                        # Variables de entorno (crear este archivo)
├── .env.example               # Ejemplo de variables de entorno
└── playwright.config.ts       # Configuración de Playwright
```

## 🧪 Ejecutar las pruebas

### Primera ejecución (guardar sesión)

La primera vez que ejecutes las pruebas, el setup de autenticación (`auth.setup.ts`) se ejecutará automáticamente:

```bash
npm test
```

Esto hará:
1. Login en Salesforce con tus credenciales
2. Guardará la sesión en `playwright/.auth/user.json`
3. Ejecutará las pruebas usando la sesión guardada

### Ejecuciones subsecuentes

En las siguientes ejecuciones:
- ✅ **NO** se pedirá 2FA
- ✅ Se usará la sesión guardada
- ✅ Las pruebas serán más rápidas

```bash
npm test
```

### Ejecutar solo el test de crear Lead

```bash
npx playwright test create.lead
```

### Ejecutar con interfaz gráfica (útil para desarrollo)

```bash
npx playwright test --ui
```

### Ver el reporte de las pruebas

```bash
npx playwright show-report
```

## 🔧 Comandos útiles

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar solo en Chrome
npx playwright test --project=chromium

# Ejecutar en modo debug
npx playwright test --debug

# Regenerar la sesión (si expiró)
npx playwright test auth.setup

# Ejecutar test específico
npx playwright test create.lead.spec.ts
```

## 📖 Cómo funciona

### 1. Setup de Autenticación (`auth.setup.ts`)

Este archivo se ejecuta **antes** de todas las pruebas:
- Hace login en Salesforce
- Usa el Security Token si está disponible
- Guarda las cookies y el estado de la sesión en `playwright/.auth/user.json`

### 2. Tests (`*.spec.ts`)

Los tests usan la sesión guardada:
- No necesitan hacer login
- Comienzan directamente con la sesión activa
- Son más rápidos y confiables

### 3. Storage State

El archivo `playwright/.auth/user.json` contiene:
- Cookies de sesión
- Local Storage
- Session Storage
- Tokens de autenticación

## 🎯 Crear un Lead

El test `create.lead.spec.ts` incluye dos ejemplos:

1. **Lead completo**: Con todos los campos (nombre, apellido, email, teléfono, etc.)
2. **Lead mínimo**: Solo campos obligatorios (apellido y empresa)

Puedes personalizar los datos del lead en el test:

```typescript
const leadData = {
  firstName: 'Juan',
  lastName: 'Pérez',
  company: 'Empresa Test SA',
  email: 'juan.perez@empresatest.com',
  phone: '+34 600 123 456',
  title: 'Director de Ventas',
  leadStatus: 'Nuevo',
};
```

## ⚠️ Solución de problemas

### La sesión expiró

Si obtienes errores de autenticación:
```bash
# Regenera la sesión
npx playwright test auth.setup
```

### Cambios en los selectores de Salesforce

Salesforce actualiza su UI regularmente. Si los tests fallan por selectores:
1. Ejecuta las pruebas con `--debug` para ver los elementos
2. Actualiza los selectores en los archivos de páginas (`src/pages/*.ts`)

### Security Token no funciona

Verifica que:
1. El Security Token está correcto (sin espacios adicionales)
2. El archivo `.env` está en la raíz del proyecto
3. Has ejecutado `npm test` para que se carguen las variables

### 2FA sigue apareciendo

Si Salesforce sigue pidiendo 2FA:
1. Asegúrate de usar el Security Token
2. Agrega la IP desde donde ejecutas las pruebas a las IPs confiables en Salesforce:
   - Setup > Network Access > New
3. Considera usar una org de desarrollo/sandbox

## 📚 Recursos adicionales

- [Documentación de Playwright](https://playwright.dev)
- [Authentication en Playwright](https://playwright.dev/docs/auth)
- [Salesforce Developer](https://developer.salesforce.com)
- [Security Token Salesforce](https://help.salesforce.com/s/articleView?id=sf.user_security_token.htm)

## 🤝 Contribuciones

Si encuentras algún problema o tienes sugerencias, no dudes en crear un issue o pull request.

## 📄 Licencia

ISC
