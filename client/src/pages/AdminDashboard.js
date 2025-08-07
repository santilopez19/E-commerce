import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  FaChartBar, 
  FaBox, 
  FaShoppingCart, 
  FaUsers, 
  FaDollarSign, 
  FaExclamationTriangle,
  FaCalendarAlt,
  FaArrowRight
} from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get('/api/admin/metrics');
      setMetrics(response.data);
    } catch (error) {
      console.error('Error fetching metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando métricas...</div>;
  }

  if (!metrics) {
    return <div className="error">Error cargando métricas</div>;
  }

  // Datos de ejemplo para el gráfico
  const chartData = [
    { name: 'Lun', ventas: 1200 },
    { name: 'Mar', ventas: 1900 },
    { name: 'Mié', ventas: 1500 },
    { name: 'Jue', ventas: 2100 },
    { name: 'Vie', ventas: 1800 },
    { name: 'Sáb', ventas: 2400 },
    { name: 'Dom', ventas: 2200 },
  ];

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '30px' }}>Panel de Administración</h1>

      {/* Metrics Cards */}
      <div className="admin-dashboard">
        <div className="metric-card">
          <div className="metric-value">{metrics.totalProducts}</div>
          <div className="metric-label">Total Productos</div>
          <FaBox style={{ fontSize: '2rem', color: '#007bff', marginTop: '10px' }} />
        </div>

        <div className="metric-card">
          <div className="metric-value">{metrics.totalOrders}</div>
          <div className="metric-label">Total Órdenes</div>
          <FaShoppingCart style={{ fontSize: '2rem', color: '#28a745', marginTop: '10px' }} />
        </div>

        <div className="metric-card">
          <div className="metric-value">{metrics.totalUsers}</div>
          <div className="metric-label">Usuarios Registrados</div>
          <FaUsers style={{ fontSize: '2rem', color: '#ffc107', marginTop: '10px' }} />
        </div>

        <div className="metric-card">
          <div className="metric-value">${metrics.totalRevenue?.toFixed(2) || '0.00'}</div>
          <div className="metric-label">Ingresos Totales</div>
          <FaDollarSign style={{ fontSize: '2rem', color: '#28a745', marginTop: '10px' }} />
        </div>

        <div className="metric-card">
          <div className="metric-value">{metrics.lowStock}</div>
          <div className="metric-label">Stock Bajo</div>
          <FaExclamationTriangle style={{ fontSize: '2rem', color: '#dc3545', marginTop: '10px' }} />
        </div>

        <div className="metric-card">
          <div className="metric-value">{metrics.recentOrders}</div>
          <div className="metric-label">Órdenes Recientes</div>
          <FaCalendarAlt style={{ fontSize: '2rem', color: '#6c757d', marginTop: '10px' }} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Acciones Rápidas</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <Link to="/admin/products" className="btn btn-primary" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            textDecoration: 'none'
          }}>
            <span>Gestionar Productos</span>
            <FaArrowRight />
          </Link>
          
          <Link to="/admin/orders" className="btn btn-secondary" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            textDecoration: 'none'
          }}>
            <span>Ver Órdenes</span>
            <FaArrowRight />
          </Link>
          
          <Link to="/admin/import" className="btn btn-secondary" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            textDecoration: 'none'
          }}>
            <span>Importar Productos</span>
            <FaArrowRight />
          </Link>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Ventas de la Semana</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="ventas" stroke="#007bff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Actividad Reciente</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ marginBottom: '15px', color: '#007bff' }}>Productos con Stock Bajo</h4>
            <p style={{ color: '#666' }}>
              {metrics.lowStock} productos necesitan reposición
            </p>
            <Link to="/admin/products" style={{ color: '#007bff', textDecoration: 'none' }}>
              Ver productos →
            </Link>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '15px', color: '#28a745' }}>Órdenes Pendientes</h4>
            <p style={{ color: '#666' }}>
              {metrics.recentOrders} órdenes en los últimos 7 días
            </p>
            <Link to="/admin/orders" style={{ color: '#007bff', textDecoration: 'none' }}>
              Ver órdenes →
            </Link>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '15px', color: '#ffc107' }}>Nuevos Usuarios</h4>
            <p style={{ color: '#666' }}>
              {metrics.totalUsers} usuarios registrados en total
            </p>
            <span style={{ color: '#007bff' }}>
              Ver estadísticas →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
