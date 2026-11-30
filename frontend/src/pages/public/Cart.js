import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { cartAPI, orderAPI } from '../../api/apiServices';
import { toast } from 'react-toastify';

const Cart = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [checkoutData, setCheckoutData] = useState({
    shippingAddress: '',
    paymentMethod: 'Credit Card',
    notes: '',
  });

  const fetchCart = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [cartResponse, totalResponse] = await Promise.all([
        cartAPI.getItems(user.id),
        cartAPI.getTotal(user.id),
      ]);
      setCartItems(cartResponse.data || []);
      setTotal(totalResponse.data || 0);
    } catch (error) {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchCart();
  }, [isAuthenticated, navigate, fetchCart]);

  const updateQuantity = async (productId, quantity) => {
    if (!user) return;
    try {
      await cartAPI.updateItem(user.id, productId, quantity);
      fetchCart();
      toast.success('Cart updated');
    } catch (error) {
      toast.error('Unable to update quantity');
    }
  };

  const removeItem = async (productId) => {
    if (!user) return;
    try {
      await cartAPI.removeItem(user.id, productId);
      fetchCart();
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Unable to remove item');
    }
  };

  const handleCheckout = async () => {
    if (!user) return;
    if (cartItems.length === 0) {
      toast.info('Your cart is empty');
      return;
    }

    try {
      await orderAPI.checkout(user.id, checkoutData);
      toast.success('Order placed successfully');
      fetchCart();
      setCheckoutData({ shippingAddress: '', paymentMethod: 'Credit Card', notes: '' });
    } catch (error) {
      toast.error('Checkout failed');
    }
  };

  return (
    <div className="cart-page container">
      <h1>Your Cart</h1>
      {loading ? (
        <div className="loading">Loading cart...</div>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty. Add products to continue.</p>
      ) : (
        <>
          <div className="cart-table-wrapper">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.productId}>
                    <td>{item.productName}</td>
                    <td>${item.productPrice}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
                      />
                    </td>
                    <td>${item.subtotal}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => removeItem(item.productId)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total: ${total}</p>
            <div className="checkout-form">
              <div className="form-group">
                <label>Shipping Address</label>
                <textarea
                  value={checkoutData.shippingAddress}
                  onChange={(e) => setCheckoutData({ ...checkoutData, shippingAddress: e.target.value })}
                  placeholder="Shipping address"
                />
              </div>
              <div className="form-group">
                <label>Payment Method</label>
                <select
                  value={checkoutData.paymentMethod}
                  onChange={(e) => setCheckoutData({ ...checkoutData, paymentMethod: e.target.value })}
                >
                  <option>Credit Card</option>
                  <option>PayPal</option>
                  <option>Bank Transfer</option>
                </select>
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea
                  value={checkoutData.notes}
                  onChange={(e) => setCheckoutData({ ...checkoutData, notes: e.target.value })}
                  placeholder="Order notes (optional)"
                />
              </div>
              <button className="btn btn-primary" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
