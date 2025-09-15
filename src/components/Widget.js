 
import React from "react";
import useDashboardStore from "../store";
import "./Widget.css";

function Widget({ categoryId, widget }) {
  const removeWidget = useDashboardStore((state) => state.removeWidget);

  return (
    <div className="widget">
      <div className="widget-header">
        <h3>{widget.name}</h3>
        <button
          className="remove-btn"
          onClick={() => removeWidget(categoryId, widget.id)}
        >
          ✕
        </button>
      </div>
      <div className="widget-content">{widget.text}</div>
    </div>
  );
}

export default Widget;
