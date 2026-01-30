import {Dialog, DialogTitle, DialogContent,DialogActions,TextField,Button} from "@mui/material";
import { useState } from "react";

export default function AddProductDialog({ open, onClose, onAdd }) {
  // Controlled state for input fields
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");

  // When "Add" is clicked
  const handleAdd = () => {
    if (!name || !category || quantity === "") {
      alert("Please fill all fields"); // simple validation
      return;
    }

    // Call parent function to add product
    onAdd({
      id: Date.now(), // unique id
      name,
      category,
      quantity: Number(quantity),
    });

    // Clear inputs
    setName("");
    setCategory("");
    setQuantity("");

    // Close dialog
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Product</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Product Name"
          margin="dense"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Category"
          margin="dense"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <TextField
          fullWidth
          label="Quantity"
          margin="dense"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}