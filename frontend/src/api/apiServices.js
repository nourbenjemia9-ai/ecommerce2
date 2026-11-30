import axiosInstance from './axiosConfig';

export const authAPI = {
  login: (username, password) =>
    axiosInstance.post('/auth/login', { username, password }),

  register: (username, email, password, confirmPassword, firstName, lastName) =>
    axiosInstance.post('/auth/register', {
      username,
      email,
      password,
      confirmPassword,
      firstName,
      lastName,
    }),

  validateToken: (token) =>
    axiosInstance.post(
      '/auth/validate-token',
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    ),
};

export const productAPI = {
  getAll: (page = 0, size = 12) =>
    axiosInstance.get(`/products?page=${page}&size=${size}`),

  getById: (id) => axiosInstance.get(`/products/${id}`),

  getByCategory: (categoryId, page = 0, size = 12) =>
    axiosInstance.get(`/products/category/${categoryId}?page=${page}&size=${size}`),

  search: (keyword, page = 0, size = 12) =>
    axiosInstance.get(`/products/search?keyword=${keyword}&page=${page}&size=${size}`),

  create: (productData) => axiosInstance.post('/products', productData),

  update: (id, productData) => axiosInstance.put(`/products/${id}`, productData),

  delete: (id) => axiosInstance.delete(`/products/${id}`),
};

export const categoryAPI = {
  getAll: () => axiosInstance.get('/categories'),

  getById: (id) => axiosInstance.get(`/categories/${id}`),

  create: (categoryData) => axiosInstance.post('/categories', categoryData),

  update: (id, categoryData) => axiosInstance.put(`/categories/${id}`, categoryData),

  delete: (id) => axiosInstance.delete(`/categories/${id}`),
};

export const cartAPI = {
  getItems: (userId) => axiosInstance.get(`/cart/user/${userId}`),

  addItem: (userId, productId, quantity = 1) =>
    axiosInstance.post(`/cart/add?userId=${userId}&productId=${productId}&quantity=${quantity}`),

  updateItem: (userId, productId, quantity) =>
    axiosInstance.put(`/cart/update?userId=${userId}&productId=${productId}&quantity=${quantity}`),

  removeItem: (userId, productId) =>
    axiosInstance.delete(`/cart/remove?userId=${userId}&productId=${productId}`),

  clearCart: (userId) => axiosInstance.delete(`/cart/clear?userId=${userId}`),

  getTotal: (userId) => axiosInstance.get(`/cart/total/${userId}`),
};

export const orderAPI = {
  checkout: (userId, checkoutData) =>
    axiosInstance.post(`/orders/checkout?userId=${userId}`, checkoutData),

  getUserOrders: (userId, page = 0, size = 10) =>
    axiosInstance.get(`/orders/user/${userId}?page=${page}&size=${size}`),

  getAllOrders: (page = 0, size = 10) =>
    axiosInstance.get(`/orders?page=${page}&size=${size}`),

  getById: (orderId) => axiosInstance.get(`/orders/${orderId}`),

  updateStatus: (orderId, status) =>
    axiosInstance.put(`/orders/${orderId}/status?status=${status}`),
};

export const reviewAPI = {
  getByProduct: (productId) => axiosInstance.get(`/reviews/product/${productId}`),

  add: (productId, userId, rating, comment) =>
    axiosInstance.post(
      `/reviews?productId=${productId}&userId=${userId}&rating=${rating}&comment=${comment}`
    ),

  update: (reviewId, rating, comment) =>
    axiosInstance.put(`/reviews/${reviewId}?rating=${rating}&comment=${comment}`),

  delete: (reviewId) => axiosInstance.delete(`/reviews/${reviewId}`),
};

export const userAPI = {
  getAll: (page = 0, size = 10) =>
    axiosInstance.get(`/admin/users?page=${page}&size=${size}`),

  getById: (id) => axiosInstance.get(`/admin/users/${id}`),

  update: (id, userData) => axiosInstance.put(`/admin/users/${id}`, userData),

  deactivate: (id) => axiosInstance.delete(`/admin/users/${id}/deactivate`),

  activate: (id) => axiosInstance.put(`/admin/users/${id}/activate`),
};
