import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { productAPI, cartAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getById(id);
        setProduct(response.data);
      } catch (error) {
        toast.error('Failed to load product details');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info('Please login to add products to cart');
      navigate('/login');
      return;
    }

    try {
      await cartAPI.addItem(user.id, product.id, quantity);
      toast.success('Product added to cart');
    } catch (error) {
      toast.error('Unable to add product to cart');
    }
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="loading">Loading product details...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="product-details-card">
          <div className="product-image">
            <img src={product.imageUrl} alt={product.name} />
          </div>
          <div className="product-details-info">
            <h1>{product.name}</h1>
            <p className="product-category">Category: {product.categoryName || 'N/A'}</p>
            <p className="product-price">Price: ${product.price}</p>
            <p className="product-description">{product.description}</p>
            <p className="product-stock">Stock: {product.stockQuantity ?? 'Unknown'}</p>
            <p className="product-rating">
              Rating: {product.rating ?? 0} ⭐ ({product.totalReviews ?? 0} reviews)
            </p>
            <div className="product-actions">
                <div className="quantity-selector">
                  <label>Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max={product.stockQuantity || 1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  />
                </div>
                <button className="btn btn-primary" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default ProductDetails;
