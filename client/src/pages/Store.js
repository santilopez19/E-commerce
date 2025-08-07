import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { FaSearch, FaFilter, FaShoppingCart, FaEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import ProductDetailModal from '../components/ProductDetailModal';

const Store = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, selectedCategory, currentPage]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/products/categories/list');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (selectedCategory) {
        params.category = selectedCategory;
      }

      const response = await axios.get('/api/products', { params });
      setProducts(response.data.products);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Nuestra Tienda</h1>

      {/* Search and Filter */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="search-filter-container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="form-group">
              <label htmlFor="search">Buscar productos</label>
              <div className="search-input-container">
                <input
                  type="text"
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar productos..."
                  className="search-input"
                />
                <button type="submit" className="btn btn-primary search-btn">
                  <FaSearch />
                </button>
              </div>
            </div>
          </form>

          <div className="form-group category-filter">
            <label htmlFor="category">Categoría</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="category-select"
            >
              <option value="">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : products.length === 0 ? (
        <div className="error">No se encontraron productos</div>
      ) : (
        <>
                     <div className="product-grid">
             {products.map(product => (
               <div key={product.id} className="product-card">
                 <div 
                   className="product-image-container"
                   onClick={() => handleProductClick(product)}
                   style={{ cursor: 'pointer' }}
                 >
                   <img 
                     src={product.image_url} 
                     alt={product.name}
                     className="product-image"
                   />
                   <div className="product-overlay">
                     <FaEye className="view-icon" />
                     <span>Ver detalles</span>
                   </div>
                 </div>
                                   <div className="product-info">
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                    <p className="product-description">
                      {product.description?.substring(0, 100)}...
                    </p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                     <button 
                       onClick={() => handleAddToCart(product)}
                       className="btn btn-primary"
                       style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                     >
                       <FaShoppingCart />
                       Agregar al Carrito
                     </button>
                   </div>
                   {product.stock < 5 && product.stock > 0 && (
                     <p style={{ color: '#ffc107', fontSize: '0.9rem', marginTop: '10px' }}>
                       ¡Solo quedan {product.stock} unidades!
                     </p>
                   )}
                   {product.stock === 0 && (
                     <p style={{ color: '#dc3545', fontSize: '0.9rem', marginTop: '10px' }}>
                       Agotado
                     </p>
                   )}
                 </div>
               </div>
             ))}
           </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '10px', 
              marginTop: '40px' 
            }}>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary"
              >
                Anterior
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-secondary"
              >
                Siguiente
              </button>
            </div>
          )}
                 </>
       )}

       {/* Product Detail Modal */}
       <ProductDetailModal 
         product={selectedProduct}
         isOpen={isModalOpen}
         onClose={handleCloseModal}
       />
     </div>
   );
 };

export default Store;
