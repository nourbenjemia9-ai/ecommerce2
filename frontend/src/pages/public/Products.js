import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';
import { FiFilter, FiX } from 'react-icons/fi';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    keyword: '',
    category: '',
  });
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      let response;
      if (filters.keyword) {
        response = await productAPI.search(filters.keyword, page, 12);
      } else if (filters.category) {
        response = await productAPI.getByCategory(filters.category, page, 12);
      } else {
        response = await productAPI.getAll(page, 12);
      }
      setProducts(response.data.content);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(0);
  };

  const handleClearFilters = () => {
    setFilters({ keyword: '', category: '' });
    setPage(0);
  };

  return (
    <div className="products-page">
      <div className="container">
        <h1>Products</h1>

        <div className="products-wrapper">
          {/* Filter Button for Mobile */}
          <button
            className="filter-toggle"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <FiFilter /> Filters
          </button>

          {/* Filters Sidebar */}
          <aside className={`filters-sidebar ${filterOpen ? 'open' : ''}`}>
            <div className="filter-header">
              <h2>Filters</h2>
              <button
                className="close-btn"
                onClick={() => setFilterOpen(false)}
              >
                <FiX />
              </button>
            </div>

            <div className="filter-group">
              <label>Search</label>
              <input
                type="text"
                value={filters.keyword}
                onChange={(e) => handleFilterChange('keyword', e.target.value)}
                placeholder="Search products..."
              />
            </div>

            <div className="filter-group">
              <label>Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <button className="btn btn-secondary" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </aside>

          {/* Products Grid */}
          <div className="products-content">
            {loading ? (
              <div className="loading">Loading products...</div>
            ) : products.length === 0 ? (
              <div className="no-products">No products found</div>
            ) : (
              <div className="products-grid">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="product-card-link"
                  >
                    <div className="product-card">
                      <div className="product-image">
                        <img src={product.imageUrl} alt={product.name} />
                      </div>
                      <div className="product-info">
                        <h3>{product.name}</h3>
                        <p className="price">${product.price}</p>
                        <div className="rating">
                          {'⭐'.repeat(Math.round(product.rating))}
                          <span>({product.totalReviews})</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
