import 'dotenv/config';
import bcrypt from 'bcryptjs';
import sequelize, { asegurarBaseDeDatos } from './src/Config/database';
import {
  Usuario,
  Producto,
  Sucursal,
  Categoria,
  Cliente,
  Proveedor,
  Inventario,
} from './src/Models';

async function main() {
  console.log('Conectando con PostgreSQL...');
  await asegurarBaseDeDatos();
  await sequelize.sync();
  console.log('Tablas sincronizadas correctamente en PostgreSQL.');

  // 1. Sucursales de ejemplo
  let sucursalMatriz = await Sucursal.findOne({ where: { nombre: 'Sucursal Matriz - Machala' } });
  if (!sucursalMatriz) {
    sucursalMatriz = await Sucursal.create({
      nombre: 'Sucursal Matriz - Machala',
      direccion: 'Av. 25 de Junio y Junín',
      ciudad: 'Machala',
      telefono: '072930123',
      activa: true,
    });
    console.log('Sucursal Matriz creada.');
  }

  let sucursalTerminal = await Sucursal.findOne({ where: { nombre: 'Sucursal Terminal Terrestre' } });
  if (!sucursalTerminal) {
    sucursalTerminal = await Sucursal.create({
      nombre: 'Sucursal Terminal Terrestre',
      direccion: 'Av. Ferroviaria km 1',
      ciudad: 'Machala',
      telefono: '072930456',
      activa: true,
    });
    console.log('Sucursal Terminal creada.');
  }

  // 2. Categorías
  const categoriasData = [
    { nombre: 'Herramientas', descripcion: 'Herramientas manuales y eléctricas' },
    { nombre: 'Construcción', descripcion: 'Materiales pesados para obra civil' },
    { nombre: 'Fijación', descripcion: 'Tornillería, clavos y anclajes' },
    { nombre: 'Pinturas', descripcion: 'Esmaltes, látex y solventes' },
    { nombre: 'Plomería', descripcion: 'Tuberías y accesorios hidrosanitarios' },
  ];

  const categoriasMap = new Map<string, number>();
  for (const cat of categoriasData) {
    let [c] = await Categoria.findOrCreate({
      where: { nombre: cat.nombre },
      defaults: { descripcion: cat.descripcion, activa: true },
    });
    categoriasMap.set(cat.nombre, c.id);
  }
  console.log('Categorías verificadas/creadas.');

  // 3. Proveedores
  let prov1 = await Proveedor.findOne({ where: { ruc: '0791700001001' } });
  if (!prov1) {
    prov1 = await Proveedor.create({
      nombre: 'Ferretera Nacional S.A.',
      ruc: '0791700001001',
      telefono: '042001122',
      email: 'ventas@ferrenacional.ec',
      direccion: 'Guayaquil, Vía a Daule',
      activo: true,
    });
  }

  // 4. Clientes
  let clienteFinal = await Cliente.findOne({ where: { id: 1 } });
  if (!clienteFinal) {
    clienteFinal = await Cliente.create({
      nombre: 'Consumidor Final',
      cedula_ruc: '9999999999999',
      telefono: '0999999999',
      direccion: 'Machala',
      activo: true,
    });
    console.log('Cliente Consumidor Final creado.');
  }

  let clienteJuan = await Cliente.findOne({ where: { cedula_ruc: '0705432109' } });
  if (!clienteJuan) {
    clienteJuan = await Cliente.create({
      nombre: 'Juan Carlos Pérez',
      cedula_ruc: '0705432109',
      telefono: '0987654321',
      email: 'juan.perez@email.com',
      direccion: 'Barrio Miraflores, Machala',
      activo: true,
    });
    console.log('Cliente Juan Pérez creado.');
  }

  // 5. Usuarios por Rol
  const usuariosSeed = [
    {
      nombre: 'Administrador FerreArmijos',
      email: 'admin@ferrearmijos.com',
      password: 'admin123',
      rol_id: 1, // Admin
      sucursal_id: sucursalMatriz.id,
    },
    {
      nombre: 'Carlos Vendedor',
      email: 'vendedor@ferrearmijos.com',
      password: 'vendedor123',
      rol_id: 2, // Vendedor
      sucursal_id: sucursalMatriz.id,
    },
    {
      nombre: 'Manuel Bodeguero',
      email: 'bodeguero@ferrearmijos.com',
      password: 'bodeguero123',
      rol_id: 3, // Bodeguero
      sucursal_id: sucursalMatriz.id,
    },
  ];

  for (const u of usuariosSeed) {
    let usr = await Usuario.findOne({ where: { email: u.email } });
    if (!usr) {
      usr = await Usuario.create({
        nombre: u.nombre,
        email: u.email,
        password_hash: await bcrypt.hash(u.password, 10),
        rol_id: u.rol_id,
        sucursal_id: u.sucursal_id,
        activo: true,
      });
      console.log(`Usuario creado -> ${u.nombre} (${u.email}) | rol_id: ${u.rol_id}`);
    } else {
      usr.password_hash = await bcrypt.hash(u.password, 10);
      usr.rol_id = u.rol_id;
      usr.sucursal_id = u.sucursal_id;
      usr.activo = true;
      await usr.save();
      console.log(`Usuario actualizado -> ${u.nombre} (${u.email}) | rol_id: ${u.rol_id}`);
    }
  }

  // 6. Productos
  const productosData = [
    {
      codigo: 'HER-001',
      nombre: 'Martillo de acero tubular 16 oz',
      descripcion: 'Cabeza forjada de acero con mango antideslizante',
      categoria: 'Herramientas',
      precio_compra: 5.5,
      precio_venta: 8.5,
      stockMatriz: 25,
      stockTerminal: 8,
      minimo: 5,
    },
    {
      codigo: 'HER-002',
      nombre: 'Destornillador plano 6x100mm',
      descripcion: 'Punta magnética cromo vanadio',
      categoria: 'Herramientas',
      precio_compra: 1.5,
      precio_venta: 2.75,
      stockMatriz: 40,
      stockTerminal: 12,
      minimo: 8,
    },
    {
      codigo: 'FIJ-001',
      nombre: 'Clavos 2 pulgadas para madera (libra)',
      descripcion: 'Clavos de alambre galvanizado con cabeza',
      categoria: 'Fijación',
      precio_compra: 0.8,
      precio_venta: 1.25,
      stockMatriz: 100,
      stockTerminal: 30,
      minimo: 20,
    },
    {
      codigo: 'CON-001',
      nombre: 'Cemento Holcim Fuerte 50 kg',
      descripcion: 'Cemento para todo tipo de obra estructural',
      categoria: 'Construcción',
      precio_compra: 8.4,
      precio_venta: 9.85,
      stockMatriz: 60,
      stockTerminal: 15,
      minimo: 10,
    },
    {
      codigo: 'PIN-001',
      nombre: 'Pintura látex blanca 1 galón Cóndor',
      descripcion: 'Pintura lavable antibacterial para interiores y exteriores',
      categoria: 'Pinturas',
      precio_compra: 16.0,
      precio_venta: 22.5,
      stockMatriz: 14,
      stockTerminal: 2, // Stock crítico en terminal (minimo: 5)
      minimo: 5,
    },
    {
      codigo: 'HER-003',
      nombre: 'Cinta métrica profesional 5 m',
      descripcion: 'Cinta milimetrada de alta precisión con freno',
      categoria: 'Herramientas',
      precio_compra: 2.8,
      precio_venta: 4.5,
      stockMatriz: 3, // Stock crítico en matriz (minimo: 5)
      stockTerminal: 1, // Stock crítico en terminal (minimo: 5)
      minimo: 5,
    },
    {
      codigo: 'PLO-001',
      nombre: 'Tubo PVC Desagüe 2 pulg x 3m',
      descripcion: 'Tubo de cloruro de polivinilo reforzado para desagües',
      categoria: 'Plomería',
      precio_compra: 3.2,
      precio_venta: 5.2,
      stockMatriz: 2, // Stock crítico
      stockTerminal: 20,
      minimo: 6,
    },
  ];

  for (const item of productosData) {
    const catId = categoriasMap.get(item.categoria) || 1;
    let prod = await Producto.findOne({ where: { codigo: item.codigo } });
    if (!prod) {
      prod = await Producto.create({
        codigo: item.codigo,
        nombre: item.nombre,
        descripcion: item.descripcion,
        categoria_id: catId,
        proveedor_id: prov1?.id || null,
        unidad_medida: 'unidad',
        precio_compra: item.precio_compra,
        precio_venta: item.precio_venta,
        activo: true,
      });
      console.log(`Producto creado: ${prod.nombre}`);
    } else {
      prod.nombre = item.nombre;
      prod.precio_venta = item.precio_venta;
      prod.categoria_id = catId;
      await prod.save();
    }

    // Asegurar inventario en Sucursal Matriz
    await Inventario.findOrCreate({
      where: { producto_id: prod.id, sucursal_id: sucursalMatriz.id },
      defaults: {
        producto_id: prod.id,
        sucursal_id: sucursalMatriz.id,
        stock: item.stockMatriz,
        stock_minimo: item.minimo,
        updated_at: new Date(),
      },
    });

    // Asegurar inventario en Sucursal Terminal
    await Inventario.findOrCreate({
      where: { producto_id: prod.id, sucursal_id: sucursalTerminal.id },
      defaults: {
        producto_id: prod.id,
        sucursal_id: sucursalTerminal.id,
        stock: item.stockTerminal,
        stock_minimo: item.minimo,
        updated_at: new Date(),
      },
    });
  }

  console.log('--- ¡Base de datos inicializada con éxito! ---');
  console.log('Credenciales de acceso:');
  console.log('Email: admin@ferrearmijos.com');
  console.log('Password: admin123');

  await sequelize.close();
}

main().catch((e) => {
  console.error('Error al inicializar la base de datos:');
  console.error(e);
  process.exit(1);
});
