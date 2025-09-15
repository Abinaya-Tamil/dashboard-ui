import React from "react";
import TopBar from "./components/TopBar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <TopBar />
      <Dashboard />
    </div>
  );
}

export default App;
