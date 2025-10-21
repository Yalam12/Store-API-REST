# StoreWithMongoose — API de Tienda en Línea (Express + Mongoose)

Servidor web con Express que expone recursos de **Productos** y **Ventas**, usando MongoDB/Mongoose.

## Requisitos
- Node.js LTS 18+
- MongoDB corriendo localmente 

## Configuración
1. Clona el repo y entra a la carpeta del proyecto.
2. Crea un archivo `.env` en la raíz (o copia el ejemplo):
   ```bash
   cp .env.example .env
   ```
3. Instala dependencias:
   ```bash
   npm install
   ```
4. Ejecuta el servidor:
   ```bash
   npm run start
   ```
   Por defecto se inicia en `http://localhost:3000`.

## Endpoints

### Healthcheck
- `GET /health` → `{ ok: true, status: 'UP' }`

### Productos
- `GET /api/v1/products?limit=10` → Lista de productos.
- `GET /api/v1/products/:id` → Detalle de un producto.
- `POST /api/v1/products` → Crea producto. **Body JSON:**
  ```json
  {
    "nombre": "Guantes NBR",
    "precio": 199.99,
    "cantidad": 50
  }
  ```
- `PATCH /api/v1/products/:id` → Actualiza campos del producto.
- `DELETE /api/v1/products/:id` → Elimina producto.

### Ventas
- `POST /api/v1/sales` → Crea una venta. **Body JSON:**
  ```json
  {
    "total": 2320,
    "iva": 371.2,
    "productosventa": [
      {
        "idProducto": "64f0...",
        "descripcion": "Guantes NBR",
        "precioVenta": 199.99,
        "cantidad": 2
      }
    ]
  }
  ```

- `POST /api/v1/sales/:id/products` → Agrega productos a una venta existente. **Body JSON:**
  ```json
  {
    "productos": [
      {
        "idProducto": "64f0...",
        "nombre": "Guantes NBR",
        "precioVenta": 199.99,
        "cantidad": 3
      }
    ]
  }
  ```

## Pruebas rápidas con curl

```bash
# Crear producto
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Filtro DDP 320+","precio":2899,"cantidad":10}'

# Listar productos
curl http://localhost:3000/api/v1/products

# Crear venta
curl -X POST http://localhost:3000/api/v1/sales \
  -H "Content-Type: application/json" \
  -d '{"total":2899,"iva":463.84,"productosventa":[{"idProducto":"<ID>","descripcion":"Filtro DDP 320+","precioVenta":2899,"cantidad":1}]}'
```

## Notas
- El proyecto usa **ES Modules** (`"type": "module"`).
- Variables de entorno leídas desde `variables.env` / `.env`.
- Manejo centralizado de errores con `AppError` y `globlaErrorHandler`.
