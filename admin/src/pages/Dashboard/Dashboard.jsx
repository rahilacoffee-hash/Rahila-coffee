import React, { useEffect, useState, useContext } from "react";
import { Button, Chip } from "@mui/material";
import { Visibility } from "@mui/icons-material";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../../api/axios";
import { MyContext } from "../../App";

const Dashboard = () => {
  const context = useContext(MyContext);

  const [stats, setStats] = useState({ orders: 0, sales: 0, products: 0, users: 0 });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [ordersRes, productsRes, usersRes] = await Promise.all([
        api.get("/admin/orders"),
        api.get("/admin/products"),
        api.get("/admin/users"),
      ]);

      const allOrders = ordersRes.data.data || [];
      const allProducts = productsRes.data.data || [];
      const allUsers = usersRes.data.data || [];

      const totalSales = allOrders
        .filter(o => o.payment_status === "paid" || o.payment_status === "delivered")
        .reduce((sum, o) => sum + (o.totalAmt || 0), 0);

      setStats({
        orders: allOrders.length,
        sales: totalSales,
        products: allProducts.length,
        users: allUsers.length,
      });

      setOrders(allOrders.slice(0, 5)); // show recent 5 orders
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sept", "Oct", "Nov", "Dec",
  ];

  const chartData = months.map((month, idx) => {
    const monthOrders = orders.filter(order => new Date(order.createdAt).getMonth() === idx);
    const monthSales = monthOrders.reduce((sum, o) => sum + (o.totalAmt || 0), 0);
    const monthUsers = monthOrders.reduce((sum, o) => sum + (o.userId ? 1 : 0), 0);
    return { name: month, sales: monthSales, users: monthUsers };
  });

  const getStatusColor = status => {
    switch (status) {
      case "paid":
      case "delivered": return "success";
      case "pending": return "warning";
      case "cancelled": return "error";
      default: return "primary";
    }
  };

  return (
    <>
      {/* Header */}
      <div className="relative bg-white p-8 rounded-3xl border shadow-sm mb-8 overflow-hidden">
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-amber-50 rounded-full blur-3xl opacity-50" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <h1 className="text-3xl font-black text-stone-900">
              Good Morning, {context.user?.name || "Admin"}!
            </h1>
            <p className="text-stone-500 mt-2">
              You have <span className="font-bold text-amber-800">{stats.orders} total orders</span>
            </p>
          </div>
          <Link to="/add-product">
            <Button className="!text-amber-800 !font-semibold !border !border-amber-800">
              + Add New Product
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {["orders","sales","products","users"].map((key) => (
          <div key={key} className="bg-white p-5 rounded-2xl border shadow-sm">
            <h3 className="text-sm text-stone-400 uppercase">
              {key === "orders" ? "Total Orders" :
               key === "sales" ? "Total Sales" :
               key.charAt(0).toUpperCase() + key.slice(1)}
            </h3>
            <p className="text-2xl font-bold mt-1">
              {loading ? "..." : key === "sales" ? `$${stats.sales.toFixed(2)}` : stats[key]}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl border mt-6 shadow-sm overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Recent Orders</h2>
          <Link to="/admin/orders">
            <Button size="small" className="!text-amber-800 !capitalize">View All</Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="text-xs uppercase text-stone-400 bg-stone-50">
              <tr>
                <th className="p-4 text-left">Order ID</th>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Customer</th>
                <th className="p-4 text-left">Total</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-stone-400">Loading...</td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-stone-400">No orders yet</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="border-t border-stone-50 hover:bg-stone-50 transition-colors">
                    <td className="p-4 font-mono text-xs text-amber-900 font-bold">{order.orderId}</td>
                    <td className="p-4 text-sm text-stone-600">{order.products?.[0]?.productId?.name || "—"}</td>
                    <td className="p-4 text-sm font-medium text-stone-700">{order.userId?.name || "—"}</td>
                    <td className="p-4 font-bold">${order.totalAmt?.toFixed(2)}</td>
                    <td className="p-4">
                      <Chip label={order.payment_status} color={getStatusColor(order.payment_status)} size="small" className="capitalize" />
                    </td>
                    <td className="p-4 text-center">
                      <Link to="/admin/orders">
                        <Visibility fontSize="small" className="text-stone-400 hover:text-amber-800 cursor-pointer" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="bg-white rounded-3xl border mt-6 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-stone-800">Sales Overview</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#78350f]" />Total Sales</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#10b981]" />Total Users</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="sales" stroke="#78350f" strokeWidth={3} />
            <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default Dashboard;