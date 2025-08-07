const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'ecommerce.db');
const db = new sqlite3.Database(dbPath);

const init = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabla de usuarios
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Tabla de productos
      db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        stock INTEGER DEFAULT 0,
        category TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Tabla de órdenes
      db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        total REAL NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      )`);

      // Tabla de items de orden
      db.run(`CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        product_id INTEGER,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders (id),
        FOREIGN KEY (product_id) REFERENCES products (id)
      )`);

      // Insertar admin por defecto
      db.run(`INSERT OR IGNORE INTO users (email, password, name, role) 
               VALUES ('admin@ecommerce.com', '$2a$10$rQZ8K8K8K8K8K8K8K8K8O', 'Administrador', 'admin')`);

      // Insertar productos de ejemplo
      db.run(`INSERT OR IGNORE INTO products (name, description, price, stock, category, image_url) VALUES 
        ('Laptop Gaming', 'Laptop para gaming de alto rendimiento con procesador Intel i7, 16GB RAM, SSD 512GB, GPU RTX 3060, pantalla 15.6" Full HD 144Hz. Ideal para gaming y trabajo profesional.', 1299.99, 10, 'Electrónicos', 'https://picsum.photos/400/300?random=1'),
        ('Smartphone Pro', 'Smartphone de última generación con cámara triple de 108MP, procesador Snapdragon 8 Gen 2, 256GB almacenamiento, pantalla AMOLED 6.7" 120Hz, carga rápida 65W.', 899.99, 15, 'Electrónicos', 'https://picsum.photos/400/300?random=2'),
        ('Auriculares Wireless', 'Auriculares bluetooth premium con cancelación de ruido activa, batería de 30 horas, sonido Hi-Res, micrófono integrado, compatibles con Alexa y Google Assistant.', 199.99, 25, 'Accesorios', 'https://picsum.photos/400/300?random=3'),
        ('Tablet Ultra', 'Tablet con pantalla 4K de 12.9", procesador Apple M2, 256GB almacenamiento, compatibilidad con Apple Pencil, ideal para creativos y profesionales.', 599.99, 8, 'Electrónicos', 'https://picsum.photos/400/300?random=4'),
        ('Cámara DSLR', 'Cámara profesional con sensor full-frame de 24.1MP, grabación 4K, estabilización de imagen, pantalla táctil articulada, ideal para fotografía y video profesional.', 799.99, 5, 'Electrónicos', 'https://picsum.photos/400/300?random=5')`);

      db.run('PRAGMA foreign_keys = ON', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  });
};

module.exports = {
  db,
  init
};
