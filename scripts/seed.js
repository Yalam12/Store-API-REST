
import dotenv from 'dotenv';
dotenv.config({ path: './variables.env' });

import mongoose from 'mongoose';
import { conectar, desconectar } from '../config/db.js';
import Producto from '../models/Producto.js';

async function run() {
  try {
    await conectar();
    console.log('Conectado a MongoDB para seed');

    // Datos de ejemplo
    const seedProducts = [
      { nombre: 'Filtro PD 310+', precio: 2899, cantidad: 25 },
      { nombre: 'Filtro DD 320+', precio: 1999, cantidad: 40 },
      { nombre: 'Compresor GA11 VSD', precio: 120000, cantidad: 2 },
      { nombre: 'Aceite Atlas Copco Roto-X', precio: 1499, cantidad: 60 }
    ];

    await Producto.deleteMany({});
    const inserted = await Producto.insertMany(seedProducts);
    console.log(`Se insertaron ${inserted.length} productos.`);
  } catch (err) {
    console.error('Error en seed:', err);
    process.exitCode = 1;
  } finally {
    await desconectar();
    console.log('Desconectado de MongoDB');
  }
}

run();
