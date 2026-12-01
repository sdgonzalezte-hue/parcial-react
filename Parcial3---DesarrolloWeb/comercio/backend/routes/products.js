const express = require('express');
const pool = require('../config/db');

const router = express.Router();

// GET /api/products - Listar todos los productos
router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos', details: error.message });
  }
});

// GET /api/products/:id - Obtener un producto por ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener producto', details: error.message });
  }
});

// POST /api/products - Crear un producto
router.post('/', async (req, res) => {
  const {
    name,
    price,
    image = '/assets/img/category_img_01.jpg',
    sizes = 'S/M/L/X/XL',
    rating = 3,
    brand = 'Easy Wear',
    colors = 'White / Black',
    description = '',
    reviews = 0,
  } = req.body;

  if (!name || price === undefined || price === '') {
    return res.status(400).json({ error: 'name y price son obligatorios' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO products (name, price, image, sizes, rating, brand, colors, description, reviews)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, Number(price), image, sizes, Number(rating), brand, colors, description, Number(reviews)]
    );
    const [created] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(created[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear producto', details: error.message });
  }
});

// PUT /api/products/:id - Actualizar un producto
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [existing] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const current = existing[0];
    const updated = {
      name: req.body.name ?? current.name,
      price: req.body.price !== undefined ? Number(req.body.price) : current.price,
      image: req.body.image ?? current.image,
      sizes: req.body.sizes ?? current.sizes,
      rating: req.body.rating !== undefined ? Number(req.body.rating) : current.rating,
      brand: req.body.brand ?? current.brand,
      colors: req.body.colors ?? current.colors,
      description: req.body.description ?? current.description,
      reviews: req.body.reviews !== undefined ? Number(req.body.reviews) : current.reviews,
    };

    await pool.query(
      `UPDATE products
       SET name = ?, price = ?, image = ?, sizes = ?, rating = ?, brand = ?, colors = ?, description = ?, reviews = ?
       WHERE id = ?`,
      [
        updated.name,
        updated.price,
        updated.image,
        updated.sizes,
        updated.rating,
        updated.brand,
        updated.colors,
        updated.description,
        updated.reviews,
        id,
      ]
    );

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar producto', details: error.message });
  }
});

// DELETE /api/products/:id - Eliminar un producto
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado', id: Number(req.params.id) });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto', details: error.message });
  }
});

module.exports = router;
