import React, { useState } from 'react';
import './Header.css';
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiTruck } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ cartCount = 0, wishCount = 0, search = '', setSearch }) => {
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/shop');
  };

  return (
    <>
      <div className="scroll-container">
        <marquee>Free shipping. Easy Exchange Available.</marquee>
      </div>

      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img
              src="https://cartpe.in"
              alt="Shopping Zone"
            />
          </Link>
        </div>

        <div className="menu">
          <Link to="/">HOME</Link>
          <Link to="/shop">SHOP</Link>
          <Link to="/category">CATEGORY</Link>
        </div>

        <div className="icons">
          <span onClick={() => setShowSearch(!showSearch)} title="Search">
            <FiSearch />
          </span>

          <Link to="/login" title="Login / Signup">
            <FiUser />
          </Link>

          <Link to="/wishlist" title="Wishlist">
            <FiHeart />
            <span className="cart-count">{wishCount}</span>
          </Link>

          <Link to="/cart" title="Cart">
            <FiShoppingBag />
            <span className="cart-count">{cartCount}</span>
          </Link>

          <Link to="/track-order" title="Track Order">
            <FiTruck />
          </Link>

          <Link to="/add-product" style={{ fontSize: '18px', fontWeight: 900 }} title="Add Product">
            +
          </Link>
        </div>
      </div>

      {showSearch && (
        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch && setSearch(e.target.value)}
            autoFocus
          />
          <button type="submit">Search</button>
        </form>
      )}
    </>
  );
};

export default Header;