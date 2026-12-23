import React from 'react';
import './Wishlist.css';

const Wishlist = ({ wishlist = [], toggleWishlist, addToCart }) => {
  return (
    <div className="wish-container">
      <h2>My Wishlist ({wishlist.length})</h2>

      {wishlist.length === 0 ? (
        <p className="empty-wish">Your wishlist is empty.</p>
      ) : (
        <div className="wish-grid">
          {wishlist.map((item) => (
            <div key={item.id} className="wish-card">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="wish-price">₹{item.price}</p>
              <div className="wish-btns">
                <button className="move-cart-btn" onClick={() => addToCart(item)}>
                  Add to Cart
                </button>
                <button className="remove-wish-btn" onClick={() => toggleWishlist(item)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
