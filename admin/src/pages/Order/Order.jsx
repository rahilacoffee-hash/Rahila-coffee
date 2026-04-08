import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Checkbox, Chip, Button, Select, MenuItem } from "@mui/material";
import { VisibilityOutlined, LocalShippingOutlined } from "@mui/icons-material";
import api from "../../api/axios";

const OrderList = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/admin/orders");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error("Orders fetch error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, payment_status: status } : o));
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered": return "success";
      case "paid":      return "success";
      case "shipped":   return "primary";
      case "pending":   return "warning";
      case "cancelled": return "error";
      default:          return "default";
    }
  };

  return (
    <div className="p-6 bg-white rounded-3xl shadow-sm border border-stone-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-stone-800">All Orders</h2>
          <p className="text-xs text-stone-400 mt-1 font-medium">Track and fulfill customer purchases</p>
        </div>
        <Button variant="outlined" size="small" className="!border-stone-200 !text-stone-600 !capitalize !rounded-xl">
          Export CSV
        </Button>
      </div>

      {loading ? (
        <p className="text-center py-10 text-stone-400">Loading orders...</p>
      ) : (
        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 900 }}>
            <TableHead className="bg-stone-50/50">
              <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Order ID</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Product</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Customer</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Total</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Status</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest">Date</TableCell>
                <TableCell className="!font-bold !text-stone-500 !uppercase !text-[10px] !tracking-widest !text-center">Update</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="!text-center !text-stone-400 !py-10">No orders found</TableCell>
                </TableRow>
              ) : orders.map(order => (
                <TableRow key={order._id} hover>
                  <TableCell padding="checkbox"><Checkbox /></TableCell>
                  <TableCell className="!font-mono !text-xs !text-amber-900 !font-bold">{order.orderId}</TableCell>
                  <TableCell className="!text-sm !text-stone-600">{order.product_details?.name}</TableCell>
                  <TableCell className="!font-bold !text-stone-700 !text-sm">{order.userId?.name || "—"}</TableCell>
                  <TableCell className="!font-black !text-stone-800">${order.totalAmt?.toFixed(2)}</TableCell>
                  <TableCell>
                    <Chip label={order.payment_status} color={getStatusColor(order.payment_status)} size="small" className="!font-bold !text-[10px] !rounded-lg !capitalize" />
                  </TableCell>
                  <TableCell className="!text-xs !text-stone-500 !font-medium">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.payment_status}
                      size="small"
                      onChange={e => updateStatus(order._id, e.target.value)}
                      sx={{ fontSize: "12px", minWidth: 120 }}
                    >
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="paid">Paid</MenuItem>
                      <MenuItem value="shipped">Shipped</MenuItem>
                      <MenuItem value="delivered">Delivered</MenuItem>
                      <MenuItem value="cancelled">Cancelled</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
};

export default OrderList;