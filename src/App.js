
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import Shop from './Shop';
import Category from './Category';
import AddProduct from './AddProduct';
import Login from './Login';
import Cart from './Cart';
import Wishlist from './Wishlist';
import TrackOrder from './TrackOrder';
import Footer from './Footer';

const App = () => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: 'Classic Bi-Fold Leather Wallet',
            category: 'Wallet',
            price: 799,
            image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png',
          },
          {
            id: 2,
            name: "Women's Pastel Platform Sneakers",
            category: "Women's Shoes",
            price: 1899,
            image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png',
          },
          {
            id: 3,
            name: "Men's Daily Running Sneakers",
            category: "Men's Shoe",
            price: 2199,
            image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png',
          },
          {
            id: 4,
            name: 'Polarized Aviator Sunglasses',
            category: 'Premium Sunglass',
            price: 1299,
            image: 'https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png',
          },
        ];
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWish = localStorage.getItem('wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });

  const [search, setSearch] = useState('');

  
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  
  const addProduct = (item) => {
    setProducts((prev) => [{ ...item, id: Date.now() }, ...prev]);
  };

  
  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    alert(`${item.name} added to Cart!`);
  };

  
  const removeCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

 
  const toggleWishlist = (item) => {
    setWishlist((prev) =>
      prev.some((w) => w.id === item.id)
        ? prev.filter((w) => w.id !== item.id)
        : [...prev, item]
    );
  };

  return (
    <BrowserRouter>
      <Header
        cartCount={cart.length}
        wishCount={wishlist.length}
        search={search}
        setSearch={setSearch}
      />

      <Routes>
        <Route path="/" n element={<Home addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist}/> }/>
        <Route
          path="/shop"
          element={
            <Shop
              products={products}
              search={search}
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />
        <Route path="/category" element={<Category />} />
        <Route path="/add-product" element={<AddProduct addProduct={addProduct} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart cart={cart} removeCart={removeCart} />} />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          }
        />
        <Route path="/track-order" element={<TrackOrder />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;