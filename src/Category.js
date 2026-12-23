import React from 'react';
import { Link } from 'react-router-dom';
import './Category.css';

const allCategories = [
  // Row 1
  { name: 'Wallet', image: 'https://static.vecteezy.com/system/resources/previews/037/778/446/non_2x/ai-generated-orange-leather-wallet-isolated-on-white-background-photo.jpg' },
  { name: "Women's Shoes", image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png' },
  { name: "Men's Shoe", image: 'https://tse1.mm.bing.net/th/id/OIP.uKBx_tIrTPBwvO0v9BKbSgHaHa?r=0&pid=Api&h=220&P=0' },
  { name: 'Premium Sunglass', image: 'https://tse1.mm.bing.net/th/id/OIP.FhApOAD1CNH0-oZyeQYsWwHaHa?r=0&pid=Api&h=220&P=0' },

  // Row 2
  { name: 'Shorts And 3/4ths', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png' },
  { name: 'Premium Sweatshirts', image: 'https://ninjaprintondemand.com/cdn/shop/collections/b1edaef4d63db1588ec66ab522862a7302d5f72a-800x900.jpg?v=1731525492' },
  { name: 'Hoodies', image: 'https://modaknits.com/wp-content/uploads/2024/03/hoodies-1.png' },
  { name: 'Trousers', image: 'https://cdn.shopify.com/s/files/1/0553/3774/6621/products/MU2032-BRN_1_800x1000_crop_center.jpg?v=1671003315' },

  // Row 3
  { name: 'Watches For Him', image: 'https://tse3.mm.bing.net/th/id/OIP.aj_4p9wLdAxU3qsTU7wDZAHaIG?r=0&pid=Api&h=220&P=0' },
  { name: 'Cargos', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bdba493c00.png' },
  { name: 'Premium Track Suits', image: 'https://tse2.mm.bing.net/th/id/OIP.JRQOaKIH46aXBK-vcar26wHaJ3?r=0&pid=Api&h=220&P=0' },
  { name: 'Track Pants', image: 'https://m.media-amazon.com/images/I/41iMttoihuL._SX425_.jpg' },

  // Row 4
  { name: 'Jeans', image: 'https://tse4.mm.bing.net/th/id/OIP.1pnBUHgGEZPYkv0HtZYY2AHaJ4?r=0&pid=Api&h=220&P=0' },
  { name: 'Shirts', image: 'https://tse3.mm.bing.net/th/id/OIP.UJWsBToqnJxYqA58NOac-QAAAA?r=0&pid=Api&h=220&P=0' },
  { name: 'T-Shirts', image: 'https://www.designyourway.net/blog/wp-content/uploads/2023/12/best-fonts-for-t-shirts.jpg' },
  { name: 'Loafers & Formals', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bd9f261f01.png' },

  // Row 5
  { name: 'Sandals/Chappal', image: 'https://i5.walmartimages.com/seo/Hinvhai-Closed-Toe-Sandals-Women-Clearance-Womens-Summer-Sandals-Casual-Bohemia-Gladiator-Covered-Toe-Wedge-Shoes-Comfort-Ankle-Strap-Slip-Platform-S_0f017e0a-5d40-4406-ac13-88351459d617.ca4433c03b8268b424174cf284acb2a3.jpeg' },
  { name: 'Loafers', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2ba34a5c1cf.png' },
  { name: 'Cap', image: 'https://neweracap.in/cdn/shop/files/11157579.jpg?v=1733991512&width=1920' },
  { name: 'Jackets', image: 'https://img.kwcdn.com/product/1d6586c3e4/58358340-60f2-403e-9027-f56430b50f84_1350x1800.jpeg.a.jpg' },

  // Row 6
  { name: 'Ladies Watch', image: 'https://tse1.mm.bing.net/th/id/OIP.p_2QUjOOtO71xnf8D1z2DwHaGb?r=0&pid=Api&h=220&P=0' },
  { name: 'Hand Bags', image: 'https://m.media-amazon.com/images/I/71vz71m5usL._AC_UY900_.jpg' },
  { name: 'Frames', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bdb32b4de3.png' },
  { name: 'Ladies Sunglass', image: 'https://cdn.cartpe.in/images/category_image_sm/6877d9a2585d8.jpeg' },
];

const Category = () => {
  return (
    <div className="category-page">
      <h2 className="category-heading">Shop by Category</h2>

      <div className="all-categories-grid">
        {allCategories.map((item, index) => (
          <Link to="/shop" key={index} className="category-box">
            <div className="category-img-wrap">
              <img src={item.image} alt={item.name} />
            </div>
            <p className="category-label">{item.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;