import { Router, Request, Response } from 'express';
import { registrarVenta, productosConStockBajo, responderError, obtenerPedidos } from '../Controllers/ventas.controller';
import { verificarToken, permitirRoles } from '../Middleware/auth.middleware';

const router = Router();

/**
 * GET /api/ventas
 * Obtiene el listado/historial de todos los pedidos
 */
router.get('/', verificarToken, obtenerPedidos);

/**
 * POST /api/ventas
 * Registra un nuevo pedido/venta, descuenta stock y genera movimientos.
 * Solo Admin (1) y Vendedor (2) pueden registrar ventas.
 */
router.post('/', verificarToken, permitirRoles(1, 2), async (req: Request, res: Response) => {
  try {
    // Extraemos los datos necesarios alineados con la base de datos de Ferrearmijos
    const { usuarioId, sucursalId, items, clienteId, metodoPago, observaciones } = req.body;

    // Validaciones básicas de entrada
    if (!usuarioId || !sucursalId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Faltan datos obligatorios (usuarioId, sucursalId, items)' });
    }

    const pedidoId = await registrarVenta(
      Number(usuarioId),
      Number(sucursalId),
      items,
      clienteId ? Number(clienteId) : 1, // Por defecto Consumidor Final (ID 1)
      metodoPago || 'efectivo',
      observaciones
    );

    return res.status(201).json({
      mensaje: 'Venta/Pedido registrado exitosamente',
      pedidoId,
    });
  } catch (e) {
    return responderError(res, e);
  }
});

/**
 * GET /api/ventas/stock-bajo
 * Consulta los productos con stock bajo o igual al mínimo usando la vista SQL.
 */
router.get('/stock-bajo', verificarToken, async (req: Request, res: Response) => {
  try {
    const productos = await productosConStockBajo();
    return res.json(productos);
  } catch (e) {
    return responderError(res, e);
  }
});

export default router;