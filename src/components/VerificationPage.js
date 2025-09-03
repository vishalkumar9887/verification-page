import React, { useState } from "react";
import "../styles/VerificationPage.css";

const VerificationPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match");
    } else {
      alert("Password reset successfully!");
    }
  };

  return (
    <div className="reset-container">
      <div className="logo">Phaton</div>
      <div className="illustration">
        <img src="/assets/image.png" alt="illustration" />
      </div>

      <div className="right-section">
        <div className="form-container">
          <h1>Verification complete</h1>
          <p className="subtitle">
            Your identity has been verified successfully
          </p>
          <form onSubmit={handleSubmit} className="reset-form">
            <div className="input-group">
              <label class="boom2">Create new password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label className="boom">Confirm new password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="reset-btn">
              Continue to Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerificationPage;
