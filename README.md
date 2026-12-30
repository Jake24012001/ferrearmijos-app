# FerreArmijos

Aplicación para la gestión de ventas, productos, inventario, clientes, proveedores, sucursales y usuarios de FerreArmijos.

## Aplicación principal

`Ionic_Gerencial` es el frontend principal del proyecto. Está desarrollado con Angular e Ionic y es adaptable a escritorio y navegador móvil.

`Ferrearmijosapp` es una interfaz anterior hecha con Vite y TypeScript. Se conserva como referencia, pero no es el frontend principal.

## Tecnologías

- Frontend principal: Angular, Ionic y TypeScript.
- Backend: Node.js, Express y TypeScript.
- Base de datos: PostgreSQL con Sequelize.
- Aplicación: web adaptable para escritorio y móvil desde navegador.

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

`npm run admin` sincroniza tablas y crea datos de ejemplo. También vuelve a poner las contraseñas de las cuentas semilla cada vez que se ejecuta, así que úsalo solo en desarrollo. Cuentas iniciales: `admin@ferrearmijos.com` / `admin123`, `vendedor@ferrearmijos.com` / `vendedor123`, `bodeguero@ferrearmijos.com` / `bodeguero123`.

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

Abre en el teléfono `http://IP-DE-TU-PC:4200`. La app usa ese mismo host para conectarse a la API en el puerto `3000`; permite esos puertos en el firewall de la PC si hace falta. La interfaz se entrega desde navegador, no como APK nativo. Para una publicación web con el backend en otro dominio, configura `apiUrl` en `Ionic_Gerencial/src/environments/environment.prod.ts` con la URL pública de la API.

## Estado actual

El login y los módulos principales de `Ionic_Gerencial` consumen la API; el backend y las rutas del frontend aplican permisos por rol. Reportes usa ventas guardadas. El panel de inicio aún muestra indicadores, actividad y alertas de ejemplo. La última verificación de ejecución no pudo llegar a PostgreSQL en `localhost:5432` (`ETIMEDOUT`), así que falta validar los flujos con la base activa. El backend ahora exige un `JWT_SECRET` privado de 32 caracteres o más al iniciar.

### Productos activos e inactivos

La pantalla **Gestión de productos** ofrece los filtros `Todos`, `Activo` e `Inactivo`. Para incluir productos inactivos, el frontend consulta `GET /api/productos?incluir_inactivos=1`; sin ese parámetro, la API conserva el filtro predeterminado y devuelve solo productos activos. Desactivar un producto cambia su estado a inactivo, no lo borra físicamente de la base de datos.

**Pendiente:** aunque los productos inactivos ya aparecen en la lista, el endpoint actual de actualización solo permite editar productos activos. Para reactivar un producto desde la interfaz, se debe permitir su actualización en el backend o agregar una acción específica de reactivación.

## Estructura

```text
Backend/          API Express, modelos Sequelize y configuración PostgreSQL
Ionic_Gerencial/  frontend principal Angular e Ionic
Ferrearmijosapp/  frontend anterior con Vite y TypeScript
postman/          archivos de apoyo para Postman
```
