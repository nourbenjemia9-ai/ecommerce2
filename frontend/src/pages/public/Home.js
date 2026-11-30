import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI, productAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';
import { FiArrowRight } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes, productsRes] = await Promise.all([
        categoryAPI.getAll(),
        productAPI.getAll(0, 8),
      ]);
      setCategories(categoriesRes.data);
      setFeaturedProducts(productsRes.data.content);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ECommerce Store</h1>
          <p>Discover quality products at unbeatable prices</p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Shop Now <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      {!loading && categories.length > 0 && (
        <section className="categories-section">
          <div className="container">
            <h2>Shop by Category</h2>
            <div className="categories-grid">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.id}`}
                  className="category-card"
                >
                  {category.imageUrl && (
                    <img src={category.imageUrl} alt={category.name} />
                  )}
                  <div className="category-info">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {!loading && featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <h2>Featured Products</h2>
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="product-card-link"
                >
                  <div className="product-card">
                    <div className="product-image">
                      <img src={product.imageUrl} alt={product.name} />
                      <span className="category-badge">{product.categoryName}</span>
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <div className="product-rating">
                        <span className="stars">{'⭐'.repeat(Math.round(product.rating))}</span>
                        <span className="reviews">({product.totalReviews})</span>
                      </div>
                      <div className="product-footer">
                        <span className="price">${product.price}</span>
                        <span className="stock">Stock: {product.stockQuantity}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Shipping</h3>
              <p>Quick and reliable delivery to your doorstep</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Secure Payment</h3>
              <p>Your transactions are safe and encrypted</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy for peace of mind</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>24/7 Support</h3>
              <p>Always here to help with any questions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
