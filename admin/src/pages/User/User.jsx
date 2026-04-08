import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, Chip } from "@mui/material";
import { CalendarTodayOutlined, MailOutline } from "@mui/icons-material";
import api from "../../api/axios";

const UserList = () => {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error("Users fetch error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-3xl border border-stone-100">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-stone-800">All Users</h2>
        <p className="text-xs text-stone-400 mt-1">{users.length} registered users</p>
      </div>
      {loading ? (
        <p className="text-center py-10 text-stone-400">Loading users...</p>
      ) : (
        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 800 }}>
            <TableHead className="bg-stone-50">
              <TableRow>
                <TableCell className="!font-black !text-[10px] !uppercase !tracking-widest !text-stone-400">User</TableCell>
                <TableCell className="!font-black !text-[10px] !uppercase !tracking-widest !text-stone-400">Email</TableCell>
                <TableCell className="!font-black !text-[10px] !uppercase !tracking-widest !text-stone-400">Role</TableCell>
                <TableCell className="!font-black !text-[10px] !uppercase !tracking-widest !text-stone-400">Status</TableCell>
                <TableCell className="!font-black !text-[10px] !uppercase !tracking-widest !text-stone-400">Joined</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="!text-center !text-stone-400 !py-10">No users found</TableCell></TableRow>
              ) : users.map((user, i) => (
                <TableRow key={user._id} className={i % 2 === 0 ? "bg-white" : "bg-stone-50/50"}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar src={user.avatar || `https://i.pravatar.cc/150?u=${user._id}`} sx={{ width: 32, height: 32 }} />
                      <span className="text-sm font-bold text-stone-800">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-stone-500 text-xs font-medium">
                      <MailOutline fontSize="inherit" /> {user.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip label={user.role} color={user.role === "ADMIN" ? "warning" : "default"} size="small" className="!text-[10px] !font-bold" />
                  </TableCell>
                  <TableCell>
                    <Chip label={user.status || "Active"} color={user.status !== "Suspended" ? "success" : "error"} size="small" className="!text-[10px] !font-bold" />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-stone-500 text-xs font-medium">
                      <CalendarTodayOutlined fontSize="inherit" className="text-amber-900" />
                      {new Date(user.createdAt).toLocaleDateString()}
                    </div>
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

export default UserList;