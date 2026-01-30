import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import axios from "axios"; // for API calls
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DashboardCards from "./components/DashboardCards";
import ProductTable from "./components/ProductTable";

const drawerWidth = 220;

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState("dashboard"); // "dashboard" or "products"

  // Fetch products from backend on load
  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Function to add or update product via API
  const handleAddOrUpdate = async (product) => {
    try {
      if (product._id) {
        // UPDATE
        const res = await axios.put(`http://localhost:5000/api/products/${product._id}`, product);
        setProducts((prev) => prev.map((p) => (p._id === res.data._id ? res.data : p)));
      } else {
        // ADD
        const res = await axios.post("http://localhost:5000/api/products", product);
        setProducts((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Function to delete product via API
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this product?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        setProducts((prev) => prev.filter((p) => p._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Header />
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          ml: `${drawerWidth}px`,
        }}
      >
        {currentPage === "dashboard" && <DashboardCards products={products} />}
        {currentPage === "products" && (
          <ProductTable
            products={products}
            setProducts={setProducts}
            handleAddOrUpdate={handleAddOrUpdate} // pass function
            handleDelete={handleDelete}           // pass function
          />
        )}
      </Box>
    </Box>
  );
}

export default App;
