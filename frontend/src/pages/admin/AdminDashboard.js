import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, categoryAPI, orderAPI, userAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [products, categories, orders, users] = await Promise.all([
        productAPI.getAll(0, 1),
        categoryAPI.getAll(),
        orderAPI.getAllOrders(0, 1),
        userAPI.getAll(0, 1),
      ]);

      setStats({
        totalProducts: products.data.totalElements,
        totalCategories: categories.data.length,
        totalOrders: orders.data.totalElements,
        totalUsers: users.data.totalElements,
      });
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>

        {loading ? (
          <div className="loading">Loading dashboard...</div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{stats.totalProducts}</div>
                <div className="stat-label">Total Products</div>
                <Link to="/admin/products" className="stat-link">
                  Manage Products →
                </Link>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalCategories}</div>
                <div className="stat-label">Categories</div>
                <Link to="/admin/categories" className="stat-link">
                  Manage Categories →
                </Link>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalOrders}</div>
                <div className="stat-label">Total Orders</div>
                <Link to="/admin/orders" className="stat-link">
                  View Orders →
                </Link>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalUsers}</div>
                <div className="stat-label">Registered Users</div>
                <Link to="/admin/users" className="stat-link">
                  Manage Users →
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h2>Quick Actions</h2>
              <div className="actions-grid">
                <Link to="/admin/products/new" className="btn btn-primary">
                  + Add New Product
                </Link>
                <Link to="/admin/categories/new" className="btn btn-primary">
                  + Add New Category
                </Link>
                <Link to="/admin/orders" className="btn btn-secondary">
                  View All Orders
                </Link>
                <Link to="/admin/users" className="btn btn-secondary">
                  Manage Users
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
