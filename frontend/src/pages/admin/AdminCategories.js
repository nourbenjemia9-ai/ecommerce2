import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await categoryAPI.delete(categoryId);
        toast.success('Category deleted successfully');
        fetchCategories(); // Refresh the list
      } catch (error) {
        toast.error('Failed to delete category');
      }
    }
  };

  return (
    <div className="admin-page container">
      <h1>Manage Categories</h1>
      <div className="admin-actions">
        <Link to="/admin/categories/new" className="btn btn-primary">
          Add New Category
        </Link>
      </div>
      {loading ? (
        <div className="loading">Loading categories...</div>
      ) : (
        <div className="admin-table-wrapper">
          {categories.length === 0 ? (
            <p>No categories available.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.id}</td>
                    <td>{category.name}</td>
                    <td>{category.description}</td>
                    <td>{category.isActive ? 'Yes' : 'No'}</td>
                    <td>
                      <Link to={`/admin/categories/edit/${category.id}`} className="btn btn-sm btn-secondary">Edit</Link>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(category.id)}>Delete</button>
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

export default AdminCategories;
