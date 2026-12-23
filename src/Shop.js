
import React from 'react';
import { FiHeart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './Shop.css';

const Shop = ({ products = [], search = '', addToCart, wishlist = [], toggleWishlist }) => {
  const navigate = useNavigate();

  const handleBuyNow = (product) => {
    if (addToCart) addToCart(product);
    navigate('/cart');
  };

  const list = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="shop-box">
      <h2>All Products</h2>
      <div className="shop-grid">
        {list.map((p) => {
          const isLiked = wishlist.some((w) => w.id === p.id);
          return (
            <div key={p.id} className="shop-card">
              <button
                type="button"
                className={`wish-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => toggleWishlist && toggleWishlist(p)}
                title="Add to Wishlist"
              >
                <FiHeart />
              </button>

              <img src={p.image} alt={p.name} />
              <p className="cat-tag">{p.category}</p>
              <h4>{p.name}</h4>
              <p className="price-tag">₹{p.price}</p>

              <div className="action-btns">
                <button type="button" className="cart-btn" onClick={() => addToCart && addToCart(p)}>
                  Add to Cart
                </button>
                <button type="button" className="buy-btn" onClick={() => handleBuyNow(p)}>
                  Buy Now
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Shop;