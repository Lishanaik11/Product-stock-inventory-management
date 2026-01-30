import React, { useState } from "react";
import { Box, Button, Chip, Paper, Table, TableHead, TableBody, TableRow, TableCell, TextField, Tooltip, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InventoryIcon from "@mui/icons-material/Inventory";

// Custom Dialogs
import ProductDialog from "./ProductDialog";
import StockDialog from "./StockDialog";

export default function ProductTable({ products, setProducts, handleAddOrUpdate, handleDelete }) {
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [stockProduct, setStockProduct] = useState(null);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const getStatus = (qty) => {
    if (qty === 0)
      return <Chip label="Out of Stock" sx={{ background: "linear-gradient(45deg, #e53935, #e35d5b)", color: "#fff", fontWeight: "bold" }} />;
    if (qty <= 5)
      return <Chip label="Low Stock" sx={{ background: "linear-gradient(45deg, #f7971e, #ffd200)", color: "#fff", fontWeight: "bold" }} />;
    return <Chip label="In Stock" sx={{ background: "linear-gradient(45deg, #56ab2f, #a8e063)", color: "#fff", fontWeight: "bold" }} />;
  };

  return (
    <Paper sx={{ p: 2, borderRadius: 2 }}>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <TextField
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ width: "60%" }}
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setAddProductOpen(true)}
          sx={{ background: "linear-gradient(45deg, #1E88E5, #63a4ff)", color: "#fff", fontWeight: "bold", "&:hover": { background: "linear-gradient(45deg, #1565C0, #42A5F5)" } }}
        >
          Add Product
        </Button>
      </Box>

      <Table sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#1976D2", color: "#fff" }}>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Name</TableCell>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Category</TableCell>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Quantity</TableCell>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Price</TableCell>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Status</TableCell>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredProducts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">No products found</TableCell>
            </TableRow>
          ) : (
            filteredProducts.map((p) => (
              <TableRow key={p._id} sx={{ "&:nth-of-type(odd)": { backgroundColor: "#f9f9f9" }, "&:hover": { backgroundColor: "#e3f2fd" } }}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>{p.quantity}</TableCell>
                <TableCell>{p.price}</TableCell>
                <TableCell>{getStatus(p.quantity)}</TableCell>
                <TableCell>
                  <Tooltip title="Edit Product">
                    <IconButton onClick={() => setEditProduct(p)}><EditIcon /></IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Product">
                    <IconButton onClick={() => handleDelete(p._id)}><DeleteIcon /></IconButton>
                  </Tooltip>
                  <Tooltip title="Update Stock">
                    <IconButton onClick={() => setStockProduct(p)}><InventoryIcon /></IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Product Dialog */}
      <ProductDialog
        open={Boolean(editProduct || addProductOpen)}
        product={editProduct}
        onClose={() => { setEditProduct(null); setAddProductOpen(false); }}
        onSave={handleAddOrUpdate}
      />

      {/* Stock Dialog */}
      <StockDialog
        open={Boolean(stockProduct)}
        product={stockProduct}
        onClose={() => setStockProduct(null)}
        onUpdate={(updatedProduct) => {
          // Update backend & frontend
          handleAddOrUpdate(updatedProduct);

          // Immediately update local products state to refresh status
          setProducts((prev) =>
            prev.map((p) => (p._id === updatedProduct._id ? updatedProduct : p))
          );

          // Close dialog
          setStockProduct(null);
        }}
      />
    </Paper>
  );
}
