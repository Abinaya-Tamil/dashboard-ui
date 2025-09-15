import { create } from "zustand";

const useDashboardStore = create((set) => ({
  categories: [
    {
      id: "cspm",
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: "w1", name: "Cloud Accounts", text: "Random text 1" },
        { id: "w2", name: "Risk Assessment", text: "Random text 2" }
      ]
    },
    {
      id: "cwpp",
      name: "CWPP Dashboard",
      widgets: [
        { id: "w3", name: "Top 5 Namespace Alerts", text: "Random text 3" }
      ]
    },
    {
      id: "registry",
      name: "Registry Scan",
      widgets: [
        { id: "w4", name: "Image Risk Assessment", text: "Random text 4" }
      ]
    }
  ],
  searchQuery: "",
  addWidget: (categoryId, widget) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, widgets: [...cat.widgets, widget] }
          : cat
      ),
    })),
  removeWidget: (categoryId, widgetId) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, widgets: cat.widgets.filter((w) => w.id !== widgetId) }
          : cat
      ),
    })),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));

export default useDashboardStore;
