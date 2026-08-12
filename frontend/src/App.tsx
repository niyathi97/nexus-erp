import { useState } from "react";
import "./App.css";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Stock from "./pages/Stock";
import Challans from "./pages/Challans";

import MainLayout from "./layouts/MainLayout";

function App() {
  const token = localStorage.getItem("nexus_token");

  const [currentPage, setCurrentPage] =
    useState("dashboard");

  if (!token) {
    return <Login />;
  }

  function renderPage() {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;

      case "customers":
        return <Customers />;

      case "products":
        return <Products />;

      case "stock":
        return <Stock />;

      case "challans":
        return <Challans />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <MainLayout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {renderPage()}
    </MainLayout>
  );
}

export default App;