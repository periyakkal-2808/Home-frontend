import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    alert(`Verified +91 ${mobile}`);
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2 className="login-title">Login / Signup</h2>
        <p className="login-subtitle">Enter your mobile number</p>

        {!otpSent ? (
          <form onSubmit={handleSendOtp}>
            <label className="input-label">Mobile Number</label>
            <div className="mobile-input-row">
              <span className="prefix">+91</span>
              <input
                type="tel"
                maxLength="10"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>
            <button type="submit" className="otp-button">
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <label className="input-label">Enter OTP sent to +91 {mobile}</label>
            <div className="mobile-input-row">
              <input
                type="text"
                maxLength="6"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>
            <button type="submit" className="otp-button">
              Verify OTP
            </button>
          </form>
        )}

        <p className="terms-note">
          By continuing you agree to terms &amp; conditions
        </p>
      </div>
    </div>
  );
}

export default Login;