 
import React, { useState } from "react";
import useDashboardStore from "../store";
import "./AddWidgetForm.css";

function AddWidgetForm({ categoryId, onClose }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const addWidget = useDashboardStore((state) => state.addWidget);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && text) {
      addWidget(categoryId, { id: Date.now().toString(), name, text });
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Widget</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Widget Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Widget Text"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="modal-actions">
            <button type="submit" className="btn">Add</button>
            <button type="button" className="btn cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddWidgetForm;
