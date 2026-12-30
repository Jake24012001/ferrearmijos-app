import { Router, Request, Response } from 'express';
import { registrarVenta, productosConStockBajo, responderError, obtenerPedidos } from '../Controllers/ventas.controller';
import { verificarToken, permitirRoles } from '../Middleware/auth.middleware';

const router = Router();

/**
 * GET /api/ventas
 * Obtiene el listado/historial de todos los pedidos
 */
router.get('/', verificarToken, permitirRoles(1, 2), obtenerPedidos);

/**
 * POST /api/ventas
 * Registra un nuevo pedido/venta, descuenta stock y genera movimientos.
 * Solo Admin (1) y Vendedor (2) pueden registrar ventas.
 */
router.post('/', verificarToken, permitirRoles(1, 2), async (req: Request, res: Response) => {
  try {
    // Extraemos los datos necesarios alineados con la base de datos de Ferrearmijos
    const { sucursalId: sucursalSolicitada, items, clienteId, metodoPago, observaciones } = req.body;
    const usuarioId = req.usuario!.id;
    const sucursalId = req.usuario!.rol_id === 1 && sucursalSolicitada
      ? Number(sucursalSolicitada)
      : Number(req.usuario!.sucursal_id);

    // Validaciones básicas de entrada
    if (!sucursalId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'La cuenta debe tener sucursal asignada y la venta requiere productos' });
    }
    if (items.some((item) => !Number.isInteger(Number(item.productoId)) ||
      Number(item.productoId) < 1 || !Number.isInteger(Number(item.cantidad)) || Number(item.cantidad) < 1)) {
      return res.status(400).json({ error: 'Cada producto requiere un ID válido y una cantidad entera mayor a cero' });
    }
    const metodosValidos = ['efectivo', 'tarjeta', 'transferencia', 'credito'];
    const metodoNormalizado = String(metodoPago || 'efectivo').toLowerCase();
    if (!metodosValidos.includes(metodoNormalizado)) {
      return res.status(400).json({ error: 'Método de pago inválido' });
    }

    const pedidoId = await registrarVenta(
      Number(usuarioId),
      Number(sucursalId),
      items,
      clienteId ? Number(clienteId) : 1, // Por defecto Consumidor Final (ID 1)
      metodoNormalizado as 'efectivo' | 'tarjeta' | 'transferencia' | 'credito',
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
router.get('/stock-bajo', verificarToken, permitirRoles(1, 3), async (req: Request, res: Response) => {
  try {
    const productos = await productosConStockBajo();
    return res.json(productos);
  } catch (e) {
    return responderError(res, e);
  }
});

export default router;
