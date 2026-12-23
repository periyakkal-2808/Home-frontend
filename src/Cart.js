
import React from 'react';
import './Cart.css';

const Cart = ({ cart = [], removeCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2>Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <p className="empty-cart-text">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="cart-item">
              <div className="cart-item-info">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
              </div>
              <button className="remove-btn" onClick={() => removeCart(i)}>
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn" onClick={() => alert('Order placed!')}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;