import { useState } from "react";
import Navbar from "./components/Navbar";

import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

import "./index.css";

function App() {
  const [page, setPage] = useState("users");

  return (
    <div className="app-root">
      <Navbar />

      <div className="app-container">
        <aside className="sidebar">
          <button className={page === "users" ? "active" : ""} onClick={() => setPage("users")}>Users</button>
          <button className={page === "products" ? "active" : ""} onClick={() => setPage("products")}>Products</button>
          <button className={page === "orders" ? "active" : ""} onClick={() => setPage("orders")}>Orders</button>
        </aside>

        <main className="content">
          {page === "users" && <Users />}
          {page === "products" && <Products />}
          {page === "orders" && <Orders />}
        </main>
      </div>
    </div>
  );
}

export default App;