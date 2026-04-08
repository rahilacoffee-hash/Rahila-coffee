import React, { useState, useEffect, useContext } from "react";
import { Button, MenuItem, Select, TextField, Breadcrumbs } from "@mui/material";
import { CloudUpload, Home, Category } from "@mui/icons-material";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import { MyContext } from "../../App";

const EditProduct = () => {
  const { id }   = useParams();
  const context  = useContext(MyContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "", price: "", countInStock: "", description: "",
    roastLevel: "medium", origin: "", grindType: "whole bean",
  });
  const [loading, setLoading]       = useState(false);
  const [fetching, setFetching]     = useState(true);
  const [currentImage, setCurrentImage] = useState("");
  const [newImages, setNewImages]   = useState([]);

  // Load existing product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/product/${id}`);
        const p   = res.data.data;
        setFormData({
          name:         p.name         || "",
          price:        p.price        || "",
          countInStock: p.countInStock || "",
          description:  p.description  || "",
          roastLevel:   p.roastLevel   || "medium",
          origin:       p.origin       || "",
          grindType:    p.grindType    || "whole bean",
        });
        setCurrentImage(p.images?.[0] || "");
      } catch (err) {
        context.openAlertBox("error", "Failed to load product");
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => setNewImages(Array.from(e.target.files));

  const handleSubmit = async () => {
    if (!formData.name || !formData.price) {
      context.openAlertBox("error", "Name and Price are required");
      return;
    }

    const data = new FormData();
    data.append("name",         formData.name);
    data.append("price",        formData.price);
    data.append("countInStock", formData.countInStock);
    data.append("description",  formData.description);
    data.append("roastLevel",   formData.roastLevel);
    data.append("origin",       formData.origin);
    data.append("grindType",    formData.grindType);
    newImages.forEach(img => data.append("images", img));

    try {
      setLoading(true);
      await api.put(`/product/${id}`, {
        name:         formData.name,
        price:        Number(formData.price),
        countInStock: Number(formData.countInStock),
        description:  formData.description,
        roastLevel:   formData.roastLevel,
        origin:       formData.origin,
        grindType:    formData.grindType,
      });
      context.openAlertBox("success", "Product updated successfully!");
      navigate("/products");
    } catch (err) {
      context.openAlertBox("error", err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="flex items-center justify-center py-20"><p className="text-stone-400">Loading product...</p></div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      {/* Breadcrumbs */}
      <div className="mb-6">
        <Breadcrumbs>
          <Link to="/" className="flex items-center text-stone-500 hover:text-amber-900">
            <Home fontSize="small" className="mr-1" /> Dashboard
          </Link>
          <Link to="/products" className="flex items-center text-stone-500 hover:text-amber-900">
            <Category fontSize="small" className="mr-1" /> Products
          </Link>
          <span className="font-bold text-stone-800">Edit Product</span>
        </Breadcrumbs>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b bg-stone-50">
          <h2 className="text-xl font-bold">Edit Product</h2>
          <p className="text-xs text-stone-400 mt-1">Update the details for this product</p>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT */}
          <div className="space-y-5">
            <TextField fullWidth label="Product Name *"
              name="name" value={formData.name} onChange={handleChange} />

            <div className="flex gap-4">
              <TextField label="Price *" name="price" type="number"
                value={formData.price} onChange={handleChange} className="w-1/2" />
              <TextField label="Stock *" name="countInStock" type="number"
                value={formData.countInStock} onChange={handleChange} className="w-1/2" />
            </div>

            <TextField fullWidth multiline rows={4}
              name="description" label="Description"
              value={formData.description} onChange={handleChange} />

            <div className="flex gap-4">
              <Select name="roastLevel" value={formData.roastLevel}
                onChange={handleChange} className="w-1/2 h-[56px]">
                <MenuItem value="light">Light Roast</MenuItem>
                <MenuItem value="medium">Medium Roast</MenuItem>
                <MenuItem value="dark">Dark Roast</MenuItem>
              </Select>
              <Select name="grindType" value={formData.grindType}
                onChange={handleChange} className="w-1/2 h-[56px]">
                <MenuItem value="whole bean">Whole Bean</MenuItem>
                <MenuItem value="coarse">Coarse</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="fine">Fine</MenuItem>
              </Select>
            </div>

            <Select name="origin" value={formData.origin}
              onChange={handleChange} displayEmpty className="w-full h-[56px]">
              <MenuItem value="">Select Origin</MenuItem>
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

          {/* RIGHT — Image */}
          <div>
            <label className="text-xs font-bold text-gray-500 block mb-2 uppercase">
              Current Image
            </label>

            {/* Show current image */}
            {currentImage && (
              <div className="mb-4 rounded-xl overflow-hidden h-[160px] border">
                <img src={currentImage} alt="Current" className="w-full h-full object-cover" />
              </div>
            )}

            <label className="text-xs font-bold text-gray-400 block mb-2">
              Upload New Image (optional)
            </label>
            <input type="file" multiple hidden id="upload-edit" accept="image/*" onChange={handleImageChange} />
            <label htmlFor="upload-edit"
              className="border-2 border-dashed rounded-2xl flex flex-col items-center justify-center h-[120px] cursor-pointer hover:bg-gray-50 transition">
              <CloudUpload fontSize="large" className="text-amber-900 mb-1" />
              <p className="text-[12px] font-semibold text-stone-500">Click to replace image</p>
            </label>

            {newImages.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {newImages.map((img, i) => (
                  <img key={i} src={URL.createObjectURL(img)}
                    className="w-14 h-14 object-cover rounded-lg border" />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 p-6 border-t">
          <Link to="/products">
            <Button className="!capitalize !text-stone-500">Cancel</Button>
          </Link>
          <Button variant="contained" onClick={handleSubmit} disabled={loading}
            className="!bg-amber-900 !capitalize !px-10">
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;