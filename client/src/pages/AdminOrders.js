import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEye, FaCheck, FaTimes, FaTruck } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/admin/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Error cargando órdenes');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await axios.put(`/api/admin/orders/${orderId}/status`, { status });
      toast.success('Estado de orden actualizado');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Error actualizando estado de orden');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'processing': return '#007bff';
      case 'shipped': return '#28a745';
      case 'delivered': return '#28a745';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'processing': return 'Procesando';
      case 'shipped': return 'Enviado';
      case 'delivered': return 'Entregado';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'processing': return '⚙️';
      case 'shipped': return '🚚';
      case 'delivered': return '✅';
      case 'cancelled': return '❌';
      default: return '📋';
    }
  };

  if (loading) {
    return <div className="loading">Cargando órdenes...</div>;
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '30px' }}>Gestionar Órdenes</h1>

      <div className="card">
        <h3>Lista de Órdenes ({orders.length})</h3>
        
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
            No hay órdenes disponibles
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>
                      <strong>#{order.id}</strong>
                    </td>
                    <td>
                      <div>
                        <strong>{order.user_name}</strong>
                        <p style={{ fontSize: '0.9rem', color: '#666', margin: '5px 0 0 0' }}>
                          {order.user_email}
                        </p>
                      </div>
                    </td>
                    <td>
                      <strong>${order.total}</strong>
                    </td>
                    <td>
                      <span style={{
                        background: getStatusColor(order.status),
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        width: 'fit-content'
                      }}>
                        {getStatusIcon(order.status)} {getStatusText(order.status)}
                      </span>
                    </td>
                    <td>
                      {new Date(order.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="btn btn-secondary"
                          style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                        >
                          <FaEye />
                        </button>
                        
                        {order.status === 'pending' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'processing')}
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                            title="Marcar como procesando"
                          >
                            <FaCheck />
                          </button>
                        )}
                        
                        {order.status === 'processing' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'shipped')}
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                            title="Marcar como enviado"
                          >
                            <FaTruck />
                          </button>
                        )}
                        
                        {order.status === 'shipped' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'delivered')}
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                            title="Marcar como entregado"
                          >
                            <FaCheck />
                          </button>
                        )}
                        
                        {(order.status === 'pending' || order.status === 'processing') && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'cancelled')}
                            className="btn btn-danger"
                            style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                            title="Cancelar orden"
                          >
                            <FaTimes />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ maxWidth: '600px', maxHeight: '80vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Detalles de la Orden #{selectedOrder.id}</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="btn btn-secondary"
                style={{ padding: '5px 10px' }}
              >
                ✕
              </button>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4>Información del Cliente</h4>
              <p><strong>Nombre:</strong> {selectedOrder.user_name}</p>
              <p><strong>Email:</strong> {selectedOrder.user_email}</p>
              <p><strong>Fecha:</strong> {new Date(selectedOrder.created_at).toLocaleString('es-ES')}</p>
              <p><strong>Total:</strong> ${selectedOrder.total}</p>
              <p><strong>Estado:</strong> {getStatusText(selectedOrder.status)}</p>
            </div>

            <div>
              <h4>Productos</h4>
              <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '4px' }}>
                <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{selectedOrder.items}</p>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h4>Actualizar Estado</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {selectedOrder.status === 'pending' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'processing');
                      setSelectedOrder(null);
                    }}
                    className="btn btn-primary"
                  >
                    Marcar como Procesando
                  </button>
                )}
                
                {selectedOrder.status === 'processing' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'shipped');
                      setSelectedOrder(null);
                    }}
                    className="btn btn-primary"
                  >
                    Marcar como Enviado
                  </button>
                )}
                
                {selectedOrder.status === 'shipped' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'delivered');
                      setSelectedOrder(null);
                    }}
                    className="btn btn-primary"
                  >
                    Marcar como Entregado
                  </button>
                )}
                
                {(selectedOrder.status === 'pending' || selectedOrder.status === 'processing') && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'cancelled');
                      setSelectedOrder(null);
                    }}
                    className="btn btn-danger"
                  >
                    Cancelar Orden
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
