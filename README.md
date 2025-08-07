# Ecommerce App - Tienda Online Completa

Una aplicación de ecommerce completa construida con React, Node.js, Express y SQLite. Incluye un panel de administrador con métricas, gestión de productos, órdenes e importación de catálogos desde Excel.

## 🚀 Características

### Para Clientes
- **Home**: Página de introducción a la empresa con productos destacados
- **Tienda**: Catálogo de productos con búsqueda y filtros
- **Carrito**: Gestión de productos en el carrito con checkout
- **Autenticación**: Registro e inicio de sesión de usuarios
- **Historial**: Ver órdenes anteriores

### Para Administradores
- **Dashboard**: Métricas en tiempo real (ventas, productos, usuarios)
- **Gestión de Productos**: CRUD completo de productos
- **Gestión de Órdenes**: Ver y actualizar estados de órdenes
- **Importación Excel**: Cargar catálogos masivos desde archivos Excel
- **Métricas**: Gráficos y estadísticas de ventas

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **SQLite** - Base de datos
- **JWT** - Autenticación
- **Multer** - Manejo de archivos
- **XLSX** - Procesamiento de Excel
- **bcryptjs** - Encriptación de contraseñas

### Frontend
- **React** - Biblioteca de UI
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **React Icons** - Iconografía
- **React Toastify** - Notificaciones
- **Recharts** - Gráficos

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd ecommerce
```

2. **Instalar dependencias del servidor**
```bash
npm install
```

3. **Instalar dependencias del cliente**
```bash
cd client
npm install
cd ..
```

4. **Ejecutar la aplicación**
```bash
# En modo desarrollo (ambos servidores)
npm run dev

# O por separado:
npm run server    # Solo servidor backend
npm run client    # Solo cliente React
```

5. **Acceder a la aplicación**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🔐 Credenciales de Prueba

### Administrador
- **Email**: admin@ecommerce.com
- **Contraseña**: password

### Usuario Regular
- Registra una nueva cuenta desde la página de registro

## 📊 Estructura del Proyecto

```
ecommerce/
├── server/
│   ├── index.js          # Servidor principal
│   ├── database.js       # Configuración de base de datos
│   └── routes/
│       ├── auth.js       # Autenticación
│       ├── products.js   # Productos
│       ├── orders.js     # Órdenes
│       └── admin.js      # Panel de administrador
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/   # Componentes reutilizables
│   │   ├── contexts/     # Contextos de React
│   │   ├── pages/        # Páginas de la aplicación
│   │   ├── App.js        # Componente principal
│   │   └── index.js      # Punto de entrada
│   └── package.json
├── package.json
└── README.md
```

## 🎯 Funcionalidades Principales

### 1. Home Page
- Introducción a la empresa
- Productos destacados
- Información de beneficios
- Diseño responsive

### 2. Tienda
- Catálogo de productos con paginación
- Búsqueda por nombre y descripción
- Filtros por categoría
- Agregar productos al carrito

### 3. Carrito
- Gestión de cantidades
- Cálculo automático de totales
- Envío gratis en pedidos > $50
- Checkout con autenticación

### 4. Panel de Administrador
- **Dashboard**: Métricas en tiempo real
- **Productos**: CRUD completo con búsqueda
- **Órdenes**: Gestión de estados (pendiente → procesando → enviado → entregado)
- **Importación**: Carga masiva desde Excel

## 📈 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

### Productos
- `GET /api/products` - Listar productos (con filtros)
- `GET /api/products/:id` - Obtener producto específico
- `GET /api/products/categories/list` - Listar categorías

### Órdenes
- `POST /api/orders` - Crear orden
- `GET /api/orders/my-orders` - Historial de órdenes

### Admin
- `GET /api/admin/metrics` - Métricas del dashboard
- `GET /api/admin/products` - Listar productos (admin)
- `POST /api/admin/products` - Crear/actualizar producto
- `DELETE /api/admin/products/:id` - Eliminar producto
- `GET /api/admin/orders` - Listar órdenes (admin)
- `PUT /api/admin/orders/:id/status` - Actualizar estado
- `POST /api/admin/import-excel` - Importar productos

## 🗄️ Base de Datos

### Tablas
- **users**: Usuarios y administradores
- **products**: Catálogo de productos
- **orders**: Órdenes de compra
- **order_items**: Items de cada orden

### Datos de Ejemplo
- Usuario administrador predefinido
- 5 productos de ejemplo
- Categorías: Electrónicos, Accesorios

## 📁 Importación de Excel

### Formato Requerido
El archivo Excel debe contener las siguientes columnas:
- `name`: Nombre del producto
- `description`: Descripción
- `price`: Precio (número)
- `stock`: Cantidad en stock (número)
- `category`: Categoría
- `image_url`: URL de la imagen

### Proceso
1. Descargar plantilla desde el panel de admin
2. Llenar con datos de productos
3. Subir archivo Excel
4. Revisar resultados de importación

## 🚀 Despliegue

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
# Construir cliente
cd client
npm run build
cd ..

# Iniciar servidor
npm start
```

## 🔧 Configuración

### Variables de Entorno
Crear archivo `.env` en la raíz:
```env
PORT=5000
JWT_SECRET=tu_secreto_jwt
```

### Base de Datos
- SQLite se crea automáticamente en `server/ecommerce.db`
- No requiere configuración adicional

## 🐛 Solución de Problemas

### Error de puerto ocupado
```bash
# Cambiar puerto del servidor
PORT=5001 npm run server
```

### Error de dependencias
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error de base de datos
```bash
# Eliminar base de datos y reiniciar
rm server/ecommerce.db
npm run server
```

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 🤝 Contribuciones

1. Fork el proyecto
2. Crear rama para feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📞 Soporte

Para soporte técnico o preguntas:
- Crear un issue en el repositorio
- Contactar al equipo de desarrollo

---

**¡Disfruta usando tu ecommerce completo! 🛒✨**
