import React, { useState, useContext } from "react";
import { Button, MenuItem, Select, TextField, Breadcrumbs } from "@mui/material";
import { CloudUpload, Home, Category } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { MyContext } from "../../App";

const AddProductForm = () => {
  const context  = useContext(MyContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "", price: "", countInStock: "", description: "",
    images: [], roastLevel: "medium", origin: "", grindType: "whole bean",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setFormData({ ...formData, images: Array.from(e.target.files) });

  const handleSubmit = async () => {
    if (!formData.name)         { context.openAlertBox("error", "Product name is required"); return; }
    if (!formData.price)        { context.openAlertBox("error", "Price is required"); return; }
    if (!formData.countInStock) { context.openAlertBox("error", "Stock quantity is required"); return; }
    if (!formData.description)  { context.openAlertBox("error", "Description is required"); return; }

    const data = new FormData();
    data.append("name",         formData.name);
    data.append("price",        Number(formData.price));
    data.append("countInStock", Number(formData.countInStock));
    data.append("description",  formData.description);
    data.append("roastLevel",   formData.roastLevel);
    data.append("origin",       formData.origin);
    data.append("grindType",    formData.grindType);
    formData.images.forEach(img => data.append("images", img));

    try {
      setLoading(true);
      const res = await api.post("/product", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        context.openAlertBox("success", "Product added successfully!");
        setFormData({ name:"", price:"", countInStock:"", description:"", images:[], roastLevel:"medium", origin:"", grindType:"whole bean" });
        navigate("/admin/product");
      }
    } catch (err) {
      console.error("Add product error:", err.response?.data);
      context.openAlertBox("error", err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <Breadcrumbs>
          <Link to="/admin" className="flex items-center text-stone-500 hover:text-amber-900">
            <Home fontSize="small" className="mr-1" /> Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center text-stone-500 hover:text-amber-900">
            <Category fontSize="small" className="mr-1" /> Products
          </Link>
          <span className="font-bold">Add Product</span>
        </Breadcrumbs>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b bg-stone-50">
          <h2 className="text-xl font-bold">Add New Coffee Product</h2>
          <p className="text-xs text-stone-400 mt-1">All fields marked * are required</p>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT */}
          <div className="space-y-5">
            <TextField fullWidth label="Product Name *" name="name" value={formData.name} onChange={handleChange} />
            <TextField fullWidth label="Description *" name="description" multiline rows={4} value={formData.description} onChange={handleChange} />

            <div className="flex gap-4">
              <TextField label="Price ($) *" name="price" type="number" value={formData.price} onChange={handleChange} className="w-1/2" inputProps={{ min: 0, step: 0.01 }} />
              <TextField label="Stock (bags) *" name="countInStock" type="number" value={formData.countInStock} onChange={handleChange} className="w-1/2" inputProps={{ min: 0 }} />
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col gap-1 w-1/2">
                <label className="text-[11px] text-gray-500 font-semibold uppercase">Roast Level</label>
                <Select name="roastLevel" value={formData.roastLevel} onChange={handleChange} className="h-[56px]">
                  <MenuItem value="light">Light Roast</MenuItem>
                  <MenuItem value="medium">Medium Roast</MenuItem>
                  <MenuItem value="dark">Dark Roast</MenuItem>
                </Select>
              </div>
              <div className="flex flex-col gap-1 w-1/2">
                <label className="text-[11px] text-gray-500 font-semibold uppercase">Grind Type</label>
                <Select name="grindType" value={formData.grindType} onChange={handleChange} className="h-[56px]">
                  <MenuItem value="whole bean">Whole Bean</MenuItem>
                  <MenuItem value="coarse">Coarse</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="fine">Fine</MenuItem>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-gray-500 font-semibold uppercase">Origin</label>
              <Select name="origin" value={formData.origin} onChange={handleChange} displayEmpty className="h-[56px]">
                <MenuItem value="">Select Origin (optional)</MenuItem>
                <MenuItem value="Burundi">Burundi</MenuItem>
                <MenuItem value="Colombia">Colombia</MenuItem>
                <MenuItem value="Ecuador">Ecuador</MenuItem>
                <MenuItem value="Ethiopia">Ethiopia</MenuItem>
                <MenuItem value="Guatemala">Guatemala</MenuItem>
                <MenuItem value="Honduras">Honduras</MenuItem>
                <MenuItem value="Kenya">Kenya</MenuItem>
                <MenuItem value="Mexico">Mexico</MenuItem>
                <MenuItem value="Panama">Panama</MenuItem>
                <MenuItem value="Peru">Peru</MenuItem>
                <MenuItem value="Rwanda">Rwanda</MenuItem>
              </Select>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <label className="text-[11px] text-gray-500 font-semibold uppercase block mb-3">Product Images</label>
            <input type="file" multiple hidden id="upload" accept="image/*" onChange={handleImageChange} />
            <label htmlFor="upload"
              className="border-2 border-dashed border-amber-200 rounded-2xl flex flex-col items-center justify-center h-[220px] cursor-pointer hover:bg-amber-50 transition">
              <CloudUpload fontSize="large" className="text-amber-900 mb-2" />
              <p className="font-semibold text-stone-600">Click to upload images</p>
              <p className="text-sm text-gray-400 mt-1">JPG, PNG, WEBP supported</p>
              {formData.images.length > 0 && (
                <p className="text-[12px] text-green-600 mt-2 font-semibold">
                  {formData.images.length} image{formData.images.length > 1 ? "s" : ""} selected ✓
                </p>
              )}
            </label>
            {formData.images.length > 0 && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {formData.images.map((img, i) => (
                  <img key={i} src={URL.createObjectURL(img)} alt="preview" className="w-16 h-16 object-cover rounded-xl border-2 border-amber-200" />
                ))}
              </div>
            )}
            <div className="mt-4 bg-amber-50 rounded-xl p-4">
              <p className="text-[11px] text-amber-800">
                💡 If no image is uploaded, a default coffee image will be used automatically.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 p-6 border-t bg-stone-50">
          <Button onClick={() => navigate("/admin/products")} className="!capitalize !text-stone-500">Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={loading}
            className="!bg-amber-900 hover:!bg-amber-950 !capitalize !px-10">
            {loading ? "Adding Product..." : "Add Product"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;