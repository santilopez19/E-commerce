import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { FaTrash, FaMinus, FaPlus, FaCreditCard } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para realizar una compra');
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      toast.error('Tu carrito está vacío');
      return;
    }

    setCheckoutLoading(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: getCartTotal()
      };

      await axios.post('/api/orders', orderData);
      
      toast.success('¡Orden creada exitosamente!');
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Error al procesar la orden');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h1>Tu Carrito</h1>
        <div className="card" style={{ maxWidth: '500px', margin: '40px auto' }}>
          <h3 style={{ marginBottom: '20px' }}>Tu carrito está vacío</h3>
          <p style={{ marginBottom: '30px', color: '#666' }}>
            Agrega algunos productos para comenzar a comprar
          </p>
          <button 
            onClick={() => navigate('/store')}
            className="btn btn-primary"
          >
            Ir a la Tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>Tu Carrito</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Cart Items */}
        <div>
          <div className="card">
            <h3 style={{ marginBottom: '20px' }}>Productos ({cart.length})</h3>
            
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image_url} 
                  alt={item.name}
                />
                <div className="cart-item-info">
                  <h4 className="cart-item-title">{item.name}</h4>
                  <p className="cart-item-price">${item.price}</p>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {item.description?.substring(0, 100)}...
                  </p>
                </div>
                
                <div className="cart-item-quantity">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    <FaMinus />
                  </button>
                  <span style={{ minWidth: '30px', textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    <FaPlus />
                  </button>
                </div>
                
                <div style={{ textAlign: 'right', minWidth: '100px' }}>
                  <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="btn btn-danger"
                    style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card">
            <h3 style={{ marginBottom: '20px' }}>Resumen de la Orden</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Envío:</span>
                <span>{getCartTotal() > 50 ? 'Gratis' : '$5.00'}</span>
              </div>
              <hr style={{ margin: '15px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem' }}>
                <span>Total:</span>
                <span>${(getCartTotal() + (getCartTotal() > 50 ? 0 : 5)).toFixed(2)}</span>
              </div>
            </div>

            {getCartTotal() < 50 && (
              <div style={{ 
                background: '#fff3cd', 
                border: '1px solid #ffeaa7', 
                padding: '10px', 
                borderRadius: '4px',
                marginBottom: '20px',
                fontSize: '0.9rem'
              }}>
                Agrega ${(50 - getCartTotal()).toFixed(2)} más para envío gratis
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="btn btn-primary"
              style={{ 
                width: '100%', 
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              {checkoutLoading ? (
                'Procesando...'
              ) : (
                <>
                  <FaCreditCard />
                  Proceder al Pago
                </>
              )}
            </button>

            <button
              onClick={clearCart}
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: '10px' }}
            >
              Vaciar Carrito
            </button>
          </div>

          <div className="card" style={{ marginTop: '20px' }}>
            <h4 style={{ marginBottom: '15px' }}>Información de Envío</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '8px' }}>✓ Envío gratis en pedidos superiores a $50</li>
              <li style={{ marginBottom: '8px' }}>✓ Entrega en 2-3 días hábiles</li>
              <li style={{ marginBottom: '8px' }}>✓ Devoluciones gratuitas</li>
              <li style={{ marginBottom: '8px' }}>✓ Garantía de 30 días</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
