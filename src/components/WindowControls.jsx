import React from "react";
import { FaTimes, FaMinus, FaExpandAlt } from "react-icons/fa";

function WindowControls() {
  return (
    <div className="window-controls">
      <span className="control close">
        <FaTimes size={8} color="white" />
      </span>
      <span className="control minimize">
        <FaMinus size={8} color="white" />
      </span>
      <span className="control maximize">
        <FaExpandAlt size={8} color="white" />
      </span>
    </div>
  );
}

export default WindowControls;
