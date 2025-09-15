 
import React from "react";
import useDashboardStore from "../store";
import "./TopBar.css";

function TopBar() {
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);

  return (
    <div className="topbar">
      <div className="breadcrumb">Home / Dashboard</div>
      <div className="topbar-actions">
        <input
          type="text"
          placeholder="Search widgets..."
          className="search"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn">⚙ Settings</button>
      </div>
    </div>
  );
}

export default TopBar;
