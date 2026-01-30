import {Dialog, DialogTitle, DialogContent, DialogActions,TextField,Button,MenuItem} from "@mui/material";
import { useState, useEffect } from "react";

const categories = ["Stationery", "Electronics", "Food", "Clothing","Footwear","Makeup Products"];

export default function ProductDialog({ open, onClose, onSave, product }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  // If editing, populate fields
  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(product.category);
      setQuantity(product.quantity);
      setPrice(product.price);
    } else {
      setName("");
      setCategory("");
      setQuantity("");
      setPrice("");
    }
  }, [product, open]);

  const handleSave = () => {
    if (!name || !category || quantity === "" || price === "") {
      alert("Please fill all fields");
      return;
    }

   onSave({
  _id: product?._id,   // IMPORTANT
  name,
  category,
  quantity: Number(quantity),
  price: Number(price),
});

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{product ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Product Name"
          margin="dense"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          select
          fullWidth
          label="Category"
          margin="dense"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          fullWidth
          label="Quantity"
          type="number"
          margin="dense"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <TextField
          fullWidth
          label="Price (per unit)"
          type="number"
          margin="dense"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {product ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
