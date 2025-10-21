import { Router } from 'express';
import ProductoDAO from '../dao/ProductoDAO.js';
import { AppError } from '../utils/appError.js';

const router = Router();

// GET /api/v1/products?limit=10
router.get('/', async (req, res, next) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : undefined;
    const productos = await ProductoDAO.obtenerProductos(limit);
    res.json({ ok: true, count: productos.length, data: productos });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const prod = await ProductoDAO.obtenerProductoPorId(req.params.id);
    if (!prod) throw new AppError('Producto no encontrado', 404);
    res.json({ ok: true, data: prod });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/products
router.post('/', async (req, res, next) => {
  try {
    const created = await ProductoDAO.crearProducto(req.body);
    res.status(201).json({ ok: true, data: created });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/products/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const updated = await ProductoDAO.actualizarProductoPorId(req.params.id, req.body);
    if (!updated) throw new AppError('Producto no encontrado', 404);
    res.json({ ok: true, data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/v1/products/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await ProductoDAO.eliminarProductoPorId(req.params.id);
    if (!deleted) throw new AppError('Producto no encontrado', 404);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
