import React from "react";
import "../styles/chrome.css";
import WindowControls from "./WindowControls";
import TabsBar from "./TabsBar";
import Toolbar from "./Toolbar";
import ContentArea from "./ContentArea";

function ChromeWindow() {
  return (
    <div className="chrome-window">
      <WindowControls />
      <TabsBar />

      <Toolbar />
      <ContentArea />
    </div>
  );
}

export default ChromeWindow;
