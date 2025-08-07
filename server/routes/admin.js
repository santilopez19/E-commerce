const express = require('express');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const xlsx = require('xlsx');
const { db } = require('../database');

const router = express.Router();

// Configurar multer para subir archivos
const upload = multer({ dest: 'uploads/' });

// Middleware para verificar token de admin
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  jwt.verify(token, 'tu_secreto_jwt', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado' });
    }
    req.user = user;
    next();
  });
};

// Métricas del dashboard
router.get('/metrics', authenticateAdmin, (req, res) => {
  const queries = {
    totalProducts: 'SELECT COUNT(*) as count FROM products',
    totalOrders: 'SELECT COUNT(*) as count FROM orders',
    totalUsers: 'SELECT COUNT(*) as count FROM users WHERE role = "user"',
    totalRevenue: 'SELECT SUM(total) as total FROM orders WHERE status = "completed"',
    lowStock: 'SELECT COUNT(*) as count FROM products WHERE stock < 5',
    recentOrders: 'SELECT COUNT(*) as count FROM orders WHERE created_at >= datetime("now", "-7 days")'
  };

  const metrics = {};
  let completed = 0;
  const totalQueries = Object.keys(queries).length;

  Object.keys(queries).forEach(key => {
    db.get(queries[key], (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Error obteniendo métricas' });
      }
      metrics[key] = result.count || result.total || 0;
      completed++;

      if (completed === totalQueries) {
        res.json(metrics);
      }
    });
  });
});

// Obtener todos los productos (admin)
router.get('/products', authenticateAdmin, (req, res) => {
  db.all('SELECT * FROM products ORDER BY created_at DESC', (err, products) => {
    if (err) {
      return res.status(500).json({ error: 'Error del servidor' });
    }
    res.json(products);
  });
});

// Crear/actualizar producto
router.post('/products', authenticateAdmin, (req, res) => {
  const { id, name, description, price, stock, category, image_url } = req.body;

  if (id) {
    // Actualizar producto existente
    db.run(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category = ?, image_url = ? WHERE id = ?',
      [name, description, price, stock, category, image_url, id],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error actualizando producto' });
        }
        res.json({ message: 'Producto actualizado exitosamente' });
      }
    );
  } else {
    // Crear nuevo producto
    db.run(
      'INSERT INTO products (name, description, price, stock, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, stock, category, image_url],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error creando producto' });
        }
        res.status(201).json({ 
          message: 'Producto creado exitosamente',
          id: this.lastID 
        });
      }
    );
  }
});

// Eliminar producto
router.delete('/products/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM products WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error eliminando producto' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado exitosamente' });
  });
});

// Obtener todas las órdenes (admin)
router.get('/orders', authenticateAdmin, (req, res) => {
  db.all(`
    SELECT o.*, u.name as user_name, u.email as user_email,
           GROUP_CONCAT(p.name || ' (x' || oi.quantity || ')') as items
    FROM orders o
    LEFT JOIN users u ON o.user_id = u.id
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `, (err, orders) => {
    if (err) {
      return res.status(500).json({ error: 'Error del servidor' });
    }
    res.json(orders);
  });
});

// Actualizar estado de orden
router.put('/orders/:id/status', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error actualizando orden' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }
    res.json({ message: 'Estado de orden actualizado exitosamente' });
  });
});

// Importar productos desde Excel
router.post('/import-excel', authenticateAdmin, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ningún archivo' });
  }

  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      return res.status(400).json({ error: 'El archivo está vacío' });
    }

    let successCount = 0;
    let errorCount = 0;

    data.forEach((row, index) => {
      const { name, description, price, stock, category, image_url } = row;

      if (!name || !price) {
        errorCount++;
        return;
      }

      db.run(
        'INSERT INTO products (name, description, price, stock, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        [name, description || '', price, stock || 0, category || '', image_url || ''],
        function(err) {
          if (err) {
            errorCount++;
          } else {
            successCount++;
          }

          if (index === data.length - 1) {
            res.json({
              message: 'Importación completada',
              successCount,
              errorCount,
              total: data.length
            });
          }
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Error procesando el archivo Excel' });
  }
});

module.exports = router;
