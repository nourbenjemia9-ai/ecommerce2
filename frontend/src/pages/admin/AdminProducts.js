import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll(0, 20);
      setProducts(response.data.content || []);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(productId);
        toast.success('Product deleted successfully');
        fetchProducts(); // Refresh the list
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="admin-page container">
      <h1>Manage Products</h1>
      <div className="admin-actions">
        <Link to="/admin/products/new" className="btn btn-primary">
          Add New Product
        </Link>
      </div>
      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <div className="admin-table-wrapper">
          {products.length === 0 ? (
            <p>No products available.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.categoryName}</td>
                    <td>${product.price}</td>
                    <td>{product.stockQuantity}</td>
                    <td>{product.isActive ? 'Yes' : 'No'}</td>
                    <td>
                      <Link to={`/admin/products/edit/${product.id}`} className="btn btn-sm btn-secondary">Edit</Link>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
