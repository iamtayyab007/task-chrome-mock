import React from "react";
import { RefreshCw, Star } from "lucide-react"; // Lucide icons
import "../styles/chrome.css";

function Toolbar() {
  return (
    <div className="toolbar">
      {/* Left Side Buttons */}
      <div className="nav-buttons">
        <span className="material-icons">arrow_back</span>
        <span className="material-icons">arrow_forward</span>
        <RefreshCw size={18} />
      </div>

      {/* Address Bar */}
      <div className="address-bar">
        <i className="fas fa-lock"></i>
        <span className="url">https://www.example.com</span>
      </div>

      {/* Right Side Icons */}
      <div className="toolbar-icons">
        <Star size={18} />
        <span className="material-icons">more_vert</span>
      </div>
    </div>
  );
}

export default Toolbar;
