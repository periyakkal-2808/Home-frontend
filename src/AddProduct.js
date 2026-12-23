import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AddProduct.css';

const AddProduct = ({ addProduct }) => {
  const [form, setForm] = useState({
    name: '',
    category: 'Wallet',
    price: '',
    discountedPrice: '',
    offerPercentage: '',
    ratings: '',
    ratingsUser: '',
    image: '',
    description: '',
    stock: 'In Stock',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      ...form,
      ratings: Number(form.ratings) || 0,
      ratingsUser: Number(form.ratingsUser) || 0,
      image:
        form.image.trim() ||
        'https://unsplash.com',
    };

    try {
      await axios.post('https://order-backend-gcpa.onrender.com', productData);
    } catch (err) {
      console.log('Saved locally:', err.message);
    }
    if (addProduct) {
      addProduct({
        ...productData,
        price: Number(productData.discountedPrice || productData.price),
      });
    }

    alert('Product Added Successfully!');
    navigate('/shop');
  };

  return (
    <div className="add-page">
      <div className="add-card">
        <h2>Add New Product</h2>
        <form onSubmit={handleSubmit} className="add-form">
          <div className="form-grid">
            <div>
              <label>Product Name</label>
              <input name="name" placeholder="e.g. Leather Wallet" value={form.name} onChange={handleChange} required />
            </div>

            <div>
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="Wallet">Wallet</option>
                <option value="Women's Shoes">Women's Shoes</option>
                <option value="Men's Shoe">Men's Shoe</option>
                <option value="Premium Sunglass">Premium Sunglass</option>
                <option value="Shorts And 3/4ths">Shorts And 3/4ths</option>
                <option value="Premium Sweatshirts">Premium Sweatshirts</option>
                <option value="Hoodies">Hoodies</option>
                <option value="Trousers">Trousers</option>
                <option value="Trousers">Trousers</option>
                <option value="Trousers">Trousers</option>
                <option value="Trousers">Trousers</option>
                <option value="Sarees">Sarees</option>
                
              </select>
            </div>

            <div>
              <label>Original Price (₹)</label>
              <input name="price" placeholder="e.g. 1299" value={form.price} onChange={handleChange} required />
            </div>

            <div>
              <label>Discounted Price (₹)</label>
              <input name="discountedPrice" placeholder="e.g. 799" value={form.discountedPrice} onChange={handleChange} />
            </div>

            <div>
              <label>Offer Percentage</label>
              <input name="offerPercentage" placeholder="e.g. 38% OFF" value={form.offerPercentage} onChange={handleChange} />
            </div>

            <div>
              <label>Stock Status</label>
              <input name="stock" placeholder="e.g. In Stock (25)" value={form.stock} onChange={handleChange} />
            </div>

            <div>
              <label>Ratings (0 - 5)</label>
              <input type="number" step="0.1" max="5" name="ratings" placeholder="e.g. 4.5" value={form.ratings} onChange={handleChange} />
            </div>

            <div>
              <label>Ratings User Count</label>
              <input type="number" name="ratingsUser" placeholder="e.g. 120" value={form.ratingsUser} onChange={handleChange} />
            </div>
          </div>

          <label>Image URL</label>
          <input name="image" placeholder="Paste direct image URL (.jpg / .png)" value={form.image} onChange={handleChange} />

          <label>Description</label>
          <textarea name="description" rows="3" placeholder="Enter product details..." value={form.description} onChange={handleChange} />

          <button type="submit" className="submit-product-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;