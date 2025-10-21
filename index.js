import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { AppError, globlaErrorHandler } from './utils/appError.js';
import { conectar } from './config/db.js';
import productsRouter from './routes/products.js';
import salesRouter from './routes/sales.js';

dotenv.config({ path: './variables.env' });

const app = express();

// Conexión a Mongo
conectar()
  .then(() => console.log('Conectado a MongoDB'))
  .catch((err) => {
    console.error('Error conectando a MongoDB:', err.message);
    process.exit(1);
  });

// Middlewares básicos
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rutas
app.get('/health', (req, res) => res.json({ ok: true, status: 'UP' }));

app.use('/api/v1/products', productsRouter);
app.use('/api/v1/sales', salesRouter);

// 404 para rutas no existentes
app.use((req, res, next) => {
  next(new AppError(`No se ha podido acceder a ${req.originalUrl} en el servidor`, 404));
});

// Manejo global de errores
app.use(globlaErrorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
