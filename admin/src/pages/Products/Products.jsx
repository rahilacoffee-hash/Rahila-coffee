import React, { useEffect, useState, useContext } from "react";
import { Button, Chip } from "@mui/material";
import { Edit, Delete, Add } from "@mui/icons-material";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { MyContext } from "../../App";

const AdminProducts = () => {
  const context = useContext(MyContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/product");
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      context.openAlertBox("success", "Product deleted");
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      context.openAlertBox("error", "Failed to delete");
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 bg-white rounded-3xl shadow-sm border border-stone-100">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-stone-800">Products</h2>
          <p className="text-xs text-stone-400 mt-1">
            {products.length} total products
          </p>
        </div>
        <Link to="/add-product">
          <Button className="!text-amber-800 !font-semibold !border !border-amber-800">
            + Add New Product
          </Button>
        </Link>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-5 px-4 py-2.5 border border-stone-200 rounded-xl text-[13px] focus:outline-none focus:border-amber-700"
      />

      {/* Table */}
      {loading ? (
        <p className="text-center py-10 text-stone-400">Loading products...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left text-[11px] text-stone-400 uppercase tracking-wider bg-stone-50 border-b">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Roast</th>
                <th className="px-4 py-3">Origin</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-stone-400">
                    No products found
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p._id}
                    className="hover:bg-stone-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover border"
                        />
                        <span className="font-medium text-stone-800">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-stone-500">
                      {p.roastLevel}
                    </td>
                    <td className="px-4 py-3 text-stone-500">
                      {p.origin || "—"}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      ${p.price?.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-stone-600">
                      {p.countInStock}
                    </td>
                    <td className="px-4 py-3">
                      <Chip
                        label={p.countInStock > 0 ? "In Stock" : "Out of Stock"}
                        color={p.countInStock > 0 ? "success" : "error"}
                        size="small"
                        className="!text-[10px] !font-bold"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link to={`/edit-product/${p._id}`}>
                          <Button
                            size="small"
                            className="!min-w-0 !p-1.5 !bg-stone-100 !text-stone-600 !rounded-lg hover:!bg-amber-900 hover:!text-white"
                          >
                            <Edit fontSize="small" />
                          </Button>
                        </Link>
                        <Button
                          size="small"
                          onClick={() => deleteProduct(p._id)}
                          className="!min-w-0 !p-1.5 !bg-stone-100 !text-red-500 !rounded-lg hover:!bg-red-500 hover:!text-white"
                        >
                          <Delete fontSize="small" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
