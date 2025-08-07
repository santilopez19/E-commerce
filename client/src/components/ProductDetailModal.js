import React, { useState } from 'react';
import { IoClose, IoChevronBack, IoChevronForward } from 'react-icons/io5';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import { toast } from 'react-toastify';

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addToCart } = useCart();

  // Generate multiple images for the product (using different sizes)
  const productImages = [
    product?.image_url,
    product?.image_url?.replace('400/300', '600/400'),
    product?.image_url?.replace('400/300', '500/350'),
    product?.image_url?.replace('400/300', '450/300')
  ].filter(Boolean);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} agregado al carrito`);
  };

  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <IoClose />
        </button>
        
        <div className="modal-body">
          <div className="product-images">
            <div className="image-container">
              <img 
                src={productImages[currentImageIndex]} 
                alt={product.name}
                className="main-image"
              />
              {productImages.length > 1 && (
                <>
                  <button className="image-nav prev" onClick={prevImage}>
                    <IoChevronBack />
                  </button>
                  <button className="image-nav next" onClick={nextImage}>
                    <IoChevronForward />
                  </button>
                  <div className="image-indicators">
                    {productImages.map((_, index) => (
                      <span 
                        key={index}
                        className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <div className="product-thumbnails">
              {productImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>
          
          <div className="product-info">
            <h2 className="product-title">{product.name}</h2>
            <div className="product-price">${product.price.toFixed(2)}</div>
            <div className="product-category">{product.category}</div>
            <div className="product-stock">
              Stock disponible: {product.stock} unidades
            </div>
            <div className="product-description">
              {product.description}
            </div>
            
            <div className="product-specs">
              <h3>Especificaciones:</h3>
              <ul>
                <li><strong>Precio:</strong> ${product.price.toFixed(2)}</li>
                <li><strong>Categoría:</strong> {product.category}</li>
                <li><strong>Stock:</strong> {product.stock} unidades</li>
                <li><strong>ID del producto:</strong> #{product.id}</li>
              </ul>
            </div>
            
            <div className="modal-actions">
              <button 
                onClick={handleAddToCart}
                className="btn btn-primary modal-add-to-cart"
                disabled={product.stock === 0}
              >
                <FaShoppingCart />
                {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
