import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowRight, FaStar, FaTruck, FaShieldAlt, FaHeadset } from 'react-icons/fa';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get('/api/products?limit=4');
        setFeaturedProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '80px 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>
            Bienvenido a Nuestra Tienda
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
            Descubre productos increíbles a precios increíbles
          </p>
          <Link to="/store" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 30px' }}>
            Explorar Productos <FaArrowRight style={{ marginLeft: '10px' }} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            <div style={{ textAlign: 'center' }}>
              <FaTruck style={{ fontSize: '3rem', color: '#007bff', marginBottom: '20px' }} />
              <h3>Envío Gratis</h3>
              <p>En pedidos superiores a $50</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <FaShieldAlt style={{ fontSize: '3rem', color: '#28a745', marginBottom: '20px' }} />
              <h3>Garantía</h3>
              <p>30 días de garantía en todos los productos</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <FaHeadset style={{ fontSize: '3rem', color: '#ffc107', marginBottom: '20px' }} />
              <h3>Soporte 24/7</h3>
              <p>Estamos aquí para ayudarte</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '60px 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>
            Productos Destacados
          </h2>
          
          {loading ? (
            <div className="loading">Cargando productos...</div>
          ) : (
            <div className="product-grid">
              {featuredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                    <p className="product-description">
                      {product.description?.substring(0, 100)}...
                    </p>
                    <Link to={`/store`} className="btn btn-primary">
                      Ver Producto
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/store" className="btn btn-secondary">
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: '20px' }}>Sobre Nosotros</h2>
              <p style={{ lineHeight: '1.6', marginBottom: '20px' }}>
                Somos una empresa comprometida con ofrecer los mejores productos 
                a nuestros clientes. Con años de experiencia en el mercado, 
                nos hemos convertido en una referencia de calidad y confianza.
              </p>
              <p style={{ lineHeight: '1.6', marginBottom: '20px' }}>
                Nuestra misión es proporcionar productos de alta calidad a precios 
                competitivos, junto con un servicio al cliente excepcional.
              </p>
              <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>1000+</div>
                  <div>Clientes Satisfechos</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>500+</div>
                  <div>Productos</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>5</div>
                  <div>Años de Experiencia</div>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '40px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <h3 style={{ marginBottom: '20px' }}>¿Por qué elegirnos?</h3>
                <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                    <FaStar style={{ marginRight: '10px' }} />
                    Productos de alta calidad
                  </li>
                  <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                    <FaStar style={{ marginRight: '10px' }} />
                    Precios competitivos
                  </li>
                  <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                    <FaStar style={{ marginRight: '10px' }} />
                    Envío rápido y seguro
                  </li>
                  <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                    <FaStar style={{ marginRight: '10px' }} />
                    Atención al cliente 24/7
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
