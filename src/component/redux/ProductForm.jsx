// components/ProductForm.js
import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setProducts } from "./Action";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    img: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/data", formData);
      const res = await axios.get("http://localhost:3000/data");
      dispatch(setProducts(res.data));
      setFormData({ name: "", price: "", category: "", img: "" });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            name="price"
            placeholder="Price"
            className="form-control"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            name="category"
            placeholder="Category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            name="img"
            placeholder="Image URL"
            className="form-control"
            value={formData.img}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
