# FerreArmijos

Aplicación para la gestión de ventas, productos, inventario, clientes, proveedores, sucursales y usuarios de FerreArmijos.

## Aplicación principal

`Ionic_Gerencial` es el frontend principal del proyecto. Está desarrollado con Angular e Ionic y contiene la interfaz gerencial que se continuará integrando con la API.

`Ferrearmijosapp` es una interfaz anterior hecha con Vite y TypeScript. Se conserva como referencia, pero no es el frontend principal.

## Tecnologías

- Frontend principal: Angular, Ionic y TypeScript.
- Backend: Node.js, Express y TypeScript.
- Base de datos: PostgreSQL con Sequelize.
- Aplicación móvil: Ionic y Capacitor.

## Requisitos

- Node.js y npm.
- PostgreSQL instalado y activo.
- Una base de datos PostgreSQL inicializada por el backend.

## Configurar y ejecutar el backend

1. En `Backend`, crea `.env` a partir de `.env.example` y configura las credenciales de PostgreSQL. Cambia también `JWT_SECRET` por una clave larga y privada.
2. Instala dependencias y prepara los datos iniciales:

   ```bash
   cd Backend
   npm install
   npm run admin
   ```

3. Inicia la API:

   ```bash
   npm run dev
   ```

La API queda disponible en `http://localhost:3000`. El endpoint raíz (`/`) devuelve un mensaje de estado.

El comando `npm run admin` sincroniza las tablas y crea o actualiza los datos iniciales, incluido el usuario administrador `admin@ferrearmijos.com` con contraseña `admin123`. Cambia esa contraseña antes de usar el sistema fuera de desarrollo.

## Ejecutar el frontend principal

En otra terminal:

```bash
cd Ionic_Gerencial
npm install
npm start
```

Angular normalmente sirve la aplicación en `http://localhost:4200`.

Para abrir esta misma interfaz desde un teléfono conectado a la misma red Wi-Fi, inicia Angular escuchando en la red local:

```bash
npm start -- --host 0.0.0.0
```

Abre en el teléfono `http://IP-DE-TU-PC:4200`. La app usa ese mismo host para intentar conectarse a la API en el puerto `3000`; permite esos puertos en el firewall de la PC si fuera necesario.

## Estado actual

El login de `Ionic_Gerencial` ya consume `/api/auth/login`, guarda el token y protege las rutas de la interfaz. Los permisos finos por rol y la conexión de los módulos con datos reales siguen pendientes: varias pantallas aún usan datos de demostración, que no persisten al recargar.

## Estructura

```text
Backend/          API Express, modelos Sequelize y configuración PostgreSQL
Ionic_Gerencial/  frontend principal Angular e Ionic
Ferrearmijosapp/  frontend anterior con Vite y TypeScript
postman/          archivos de apoyo para Postman
```
