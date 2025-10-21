import { Router } from 'express';
import VentaDAO from '../dao/VentaDAO.js';
import { AppError } from '../utils/appError.js';

const router = Router();

// POST /api/v1/sales
router.post('/', async (req, res, next) => {
  try {
    const venta = await VentaDAO.crearVenta(req.body);
    res.status(201).json({ ok: true, data: venta });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/sales/:id/products  -> agrega productos a una venta existente
router.post('/:id/products', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { productos } = req.body;
    if (!Array.isArray(productos) || productos.length === 0) {
      throw new AppError('El cuerpo debe incluir un arreglo "productos" con al menos un item', 400);
    }
    const venta = await VentaDAO.agregaProductosAVenta(id, productos);
    res.json({ ok: true, data: venta });
  } catch (err) {
    next(err);
  }
});

export default router;
