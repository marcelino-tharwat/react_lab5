import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import "./ProductForm.css";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", price: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosInstance.get(`/products/${id}`);
        setForm({ name: res.data.name, price: res.data.price });
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = "Product name is required";
    }
    if (!form.price || Number(form.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axiosInstance.put(`/products/${id}`, {
        name: form.name.trim(),
        price: Number(form.price),
      });
      navigate("/products");
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  if (loading) {
    return (
      <div className="product-form-page">
        <h1>Edit Product</h1>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="product-form-page">
      <h1>Edit Product</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            name="price"
            placeholder="0"
            value={form.price}
            onChange={handleChange}
          />
          {errors.price && <span className="error-msg">{errors.price}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Update Product
        </button>
      </form>
    </div>
  );
}
