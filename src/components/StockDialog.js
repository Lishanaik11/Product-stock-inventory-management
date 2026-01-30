import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";

export default function StockDialog({ open, onClose, product, onUpdate }) {
  const [type, setType] = useState("add");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    setType("add");
    setAmount("");
  }, [product, open]);

  const handleUpdate = () => {
    const qty = Number(amount);
    if (qty <= 0 || isNaN(qty)) {
      alert("Enter a valid amount");
      return;
    }

    let newQuantity = product.quantity;
    if (type === "add") newQuantity += qty;
    else newQuantity -= qty;

    if (newQuantity < 0) {
      alert("Cannot reduce more than current stock");
      return;
    }

    // Pass updated product to parent with _id to ensure API call works
    onUpdate({ 
      _id: product._id, 
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: newQuantity
    });

    // Close dialog after update
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Update Stock: {product?.name}</DialogTitle>
      <DialogContent>
        <ToggleButtonGroup
          value={type}
          exclusive
          onChange={(e, val) => val && setType(val)}
          sx={{ mb: 2 }}
        >
          <ToggleButton value="add">Add Stock</ToggleButton>
          <ToggleButton value="remove">Remove Stock</ToggleButton>
        </ToggleButtonGroup>

        <TextField
          fullWidth
          label="Amount"
          type="number"
          margin="dense"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleUpdate}>
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
}
