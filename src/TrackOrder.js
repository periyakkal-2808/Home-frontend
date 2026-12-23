import React, { useState } from 'react';
import { FiSearch, FiCheckCircle, FiBox, FiTruck, FiPackage, FiMapPin } from 'react-icons/fi';
import './TrackOrder.css';

const orders = {
  SZ1024: {
    id: 'SZ1024',
    item: 'Leather Wallet & Running Sneakers',
    courier: 'BlueDart Express',
    estimate: '25 Dec 2026',
    step: 3,
    logs: [
      { time: '22 Dec, 2:15 PM', text: 'In Transit - Chennai Hub, TN', active: true },
      { time: '21 Dec, 6:40 PM', text: 'Shipped - Bengaluru Warehouse, KA' },
      { time: '20 Dec, 8:05 PM', text: 'Order Placed Successfully' },
    ],
  },
  SZ2050: {
    id: 'SZ2050',
    item: 'Brushed Fleece Streetwear Hoodie',
    courier: 'Delhivery Direct',
    estimate: 'Delivered (21 Dec)',
    step: 4,
    logs: [
      { time: '21 Dec, 4:10 PM', text: 'Delivered at Doorstep', active: true },
      { time: '20 Dec, 5:15 PM', text: 'Shipped - Coimbatore Hub, TN' },
      { time: '19 Dec, 3:00 PM', text: 'Order Placed Successfully' },
    ],
  },
};

const TrackOrder = () => {
  const [input, setInput] = useState('SZ1024');
  const [data, setData] = useState(orders.SZ1024);

  const handleTrack = (e) => {
    e.preventDefault();
    const id = input.trim().toUpperCase();
    setData(
      orders[id] || {
        id,
        item: 'Shopping Zone Package',
        courier: 'Shopping Zone Express',
        estimate: '26 Dec 2026',
        step: 2,
        logs: [
          { time: 'Today', text: 'Packed & Ready to Ship', active: true },
          { time: 'Yesterday', text: 'Order Confirmed' },
        ],
      }
    );
  };

  const steps = [
    { name: 'Ordered', icon: <FiCheckCircle /> },
    { name: 'Packed', icon: <FiBox /> },
    { name: 'Shipped', icon: <FiTruck /> },
    { name: 'Delivered', icon: <FiPackage /> },
  ];

  return (
    <div className="track-page">
      {/* Dark Banner */}
      <div className="track-banner">
        <span className="live-pill">LIVE TRACKER</span>
        <h2>Track Your Order</h2>
        <form onSubmit={handleTrack} className="track-bar">
          <FiSearch />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Order ID (e.g. SZ1024)"
            required
          />
          <button type="submit">Track</button>
        </form>
        <div className="quick-btns">
          <span>Try:</span>
          <button type="button" onClick={() => { setInput('SZ1024'); setData(orders.SZ1024); }}>#SZ1024</button>
          <button type="button" onClick={() => { setInput('SZ2050'); setData(orders.SZ2050); }}>#SZ2050</button>
        </div>
      </div>

      {/* Floating Result Card */}
      <div className="track-card">
        <div className="card-top">
          <div>
            <h3>Order #{data.id}</h3>
            <p>{data.item} • <b>{data.courier}</b></p>
          </div>
          <span className="est-badge">Delivery: {data.estimate}</span>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="steps-row">
          {steps.map((s, i) => (
            <div key={s.name} className={`step-box ${i + 1 <= data.step ? 'done' : ''}`}>
              <div className="step-icon">{s.icon}</div>
              <span>{s.name}</span>
            </div>
          ))}
        </div>

        {/* Timeline Updates */}
        <div className="logs-box">
          <h4>Shipment Updates</h4>
          {data.logs.map((log, i) => (
            <div key={i} className={`log-row ${log.active ? 'latest' : ''}`}>
              <FiMapPin />
              <div>
                <b>{log.text}</b>
                <span>{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;