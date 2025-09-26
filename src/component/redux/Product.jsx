// components/Product.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setProducts } from "./Action";

function Product() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    img: "",
  });

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  // Fetch Products
  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/data");
    dispatch(setProducts(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3000/data", formData);
    fetchData();
    setFormData({ name: "", price: "", category: "", img: "" });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/data/${id}`);
    fetchData();
  };

  const handleUpdate = async (id) => {
    const updated = { ...formData, id };
    await axios.put(`http://localhost:3000/data/${id}`, updated);
    fetchData();
    setFormData({ name: "", price: "", category: "", img: "" });
  };

  // Filter & Sort
  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "price-asc") return Number(a.price) - Number(b.price);
      if (sort === "price-desc") return Number(b.price) - Number(a.price);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Products</h1>

      {/* Search & Sort */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            placeholder="Search by name..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="price-asc">Price Low → High</option>
            <option value="price-desc">Price High → Low</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
          </select>
        </div>
      </div>

      {/* Product Form */}
      <form onSubmit={handleAdd} className="mb-5">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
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
          <div className="col-md-3">
            <input
              type="text"
              name="category"
              placeholder="Category"
              className="form-control"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              name="img"
              placeholder="Image URL"
              className="form-control"
              value={formData.img}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-1 d-grid">
            <button type="submit" className="btn btn-primary">
              Add
            </button>
          </div>
        </div>
      </form>

      {/* Product Cards */}
      <div className="row">
        {filteredProducts.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100">
              {p.img && (
                <img
                  src={p.img}
                  className="card-img-top"
                  alt={p.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">
                  <strong>Price:</strong> ${p.price} <br />
                  <strong>Category:</strong> {p.category}
                </p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() =>
                    setFormData({
                      name: p.name,
                      price: p.price,
                      category: p.category,
                      img: p.img,
                    })
                  }
                >
                  Edit
                </button>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleUpdate(p.id)}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
