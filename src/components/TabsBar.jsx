import React, { useState } from "react";
import "../styles/chrome.css";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: "New Tab", favicon: "🌐" },
    { title: "Example Site", favicon: "📄" },
  ];

  return (
    <div className="tab-bar">
      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`tab ${activeTab === index ? "active" : ""}`}
          onClick={() => setActiveTab(index)}
        >
          <span className="favicon">{tab.favicon}</span>
          <span className="title">{tab.title}</span>
          <span className="material-icons close-icon">close</span>
        </div>
      ))}
      <div className="new-tab-button">
        <span className="material-icons">add</span>
      </div>
    </div>
  );
};

export default Tabs;
