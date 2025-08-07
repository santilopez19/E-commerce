const express = require('express');
const jwt = require('jsonwebtoken');
const { db } = require('../database');

const router = express.Router();

// Middleware para verificar token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  jwt.verify(token, 'tu_secreto_jwt', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// Crear orden
router.post('/', authenticateToken, (req, res) => {
  const { items, total } = req.body;
  const userId = req.user.userId;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'La orden debe tener al menos un item' });
  }

  db.run('BEGIN TRANSACTION');

  // Crear la orden
  db.run(
    'INSERT INTO orders (user_id, total) VALUES (?, ?)',
    [userId, total],
    function(err) {
      if (err) {
        db.run('ROLLBACK');
        return res.status(500).json({ error: 'Error creando la orden' });
      }

      const orderId = this.lastID;
      let completed = 0;
      let hasError = false;

      // Insertar items de la orden
      items.forEach((item, index) => {
        db.run(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.productId, item.quantity, item.price],
          function(err) {
            if (err) {
              hasError = true;
            }
            completed++;

            if (completed === items.length) {
              if (hasError) {
                db.run('ROLLBACK');
                return res.status(500).json({ error: 'Error procesando la orden' });
              }

              // Actualizar stock
              let stockUpdated = 0;
              items.forEach((item, index) => {
                db.run(
                  'UPDATE products SET stock = stock - ? WHERE id = ?',
                  [item.quantity, item.productId],
                  function(err) {
                    if (err) {
                      hasError = true;
                    }
                    stockUpdated++;

                    if (stockUpdated === items.length) {
                      if (hasError) {
                        db.run('ROLLBACK');
                        return res.status(500).json({ error: 'Error actualizando stock' });
                      }

                      db.run('COMMIT');
                      res.status(201).json({ 
                        message: 'Orden creada exitosamente',
                        orderId 
                      });
                    }
                  }
                );
              });
            }
          }
        );
      });
    }
  );
});

// Obtener historial de órdenes del usuario
router.get('/my-orders', authenticateToken, (req, res) => {
  const userId = req.user.userId;

  db.all(`
    SELECT o.*, 
           GROUP_CONCAT(p.name || ' (x' || oi.quantity || ')') as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `, [userId], (err, orders) => {
    if (err) {
      return res.status(500).json({ error: 'Error del servidor' });
    }

    res.json(orders);
  });
});

module.exports = router;
