 
import React, { useState } from "react";
import useDashboardStore from "../store";
import Widget from "./Widget";
import AddWidgetForm from "./AddWidgetForm";
import "./Dashboard.css";

function Dashboard() {
  const { categories, searchQuery } = useDashboardStore();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredCategories = categories.map((cat) => ({
    ...cat,
    widgets: cat.widgets.filter((w) =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  }));

  return (
    <div className="dashboard">
      {filteredCategories.map((cat) => (
        <div key={cat.id}>
          <h2>{cat.name}</h2>
          <div className="widget-grid">
            {cat.widgets.map((w) => (
              <Widget key={w.id} categoryId={cat.id} widget={w} />
            ))}
            <div
              className="add-widget"
              onClick={() => setSelectedCategory(cat.id)}
            >
              + Add Widget
            </div>
          </div>
        </div>
      ))}

      {selectedCategory && (
        <AddWidgetForm
          categoryId={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
