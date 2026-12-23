
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiExternalLink, FiHeart } from 'react-icons/fi';
import './Home.css';

const trendingItems = [
  { id: 101, name: 'Wallet', price: 799, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png' },
  { id: 102, name: "Women's Shoes", price: 1899, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png' },
  { id: 103, name: "Men's Shoe", price: 2199, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png' },
  { id: 104, name: 'Premium Sunglass', price: 1299, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png' },
  { id: 105, name: 'Shorts And 3/4ths', price: 899, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png' },
  { id: 106, name: 'Premium Sweatshirts', price: 1499, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png' },
  { id: 107, name: 'Hoodies', price: 1699, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png' },
  { id: 108, name: 'Trousers', price: 1599, image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png' },
];

const Home = ({ addToCart, wishlist = [], toggleWishlist }) => {
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    if (addToCart) addToCart(item);
    navigate('/cart');
  };

  return (
    <div className="home-container">
      <h2 className="trending-title">Trending Category</h2>

      <div className="category-grid">
        {trendingItems.map((item) => {
          const isLiked = wishlist.some((w) => w.id === item.id);
          return (
            <div key={item.id} className="category-card">
              <button
                type="button"
                className={`home-wish-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => toggleWishlist && toggleWishlist(item)}
                title="Add to Wishlist"
              >
                <FiHeart />
              </button>

              <div className="card-image">
                <img src={item.image} alt={item.name} />
              </div>

              <p className="card-name">{item.name}</p>
              <p className="card-price">₹{item.price}</p>

              <div className="home-action-btns">
                <button type="button" className="home-cart-btn" onClick={() => addToCart && addToCart(item)}>
                  Add to Cart
                </button>
                <button type="button" className="home-buy-btn" onClick={() => handleBuyNow(item)}>
                  Buy Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="view-all-wrapper">
        <Link to="/category" className="view-all-btn">
          View All Categories <FiExternalLink />
        </Link>
      </div>
    </div>
  );
};

export default Home;