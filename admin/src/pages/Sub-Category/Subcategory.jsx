import React from "react";
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Checkbox, Chip } from "@mui/material";
import { Edit, Delete, Visibility } from "@mui/icons-material";
import { Link } from "react-router-dom";

const SubCategoryList = () => {
  return (
    <div className="p-6 bg-white rounded-3xl shadow-sm border border-stone-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-stone-800">Sub-Category Management</h2>
          <p className="text-xs text-stone-400 mt-1 font-medium">Manage specific product groupings and associations</p>
        </div>
        <Link to="/category/subCat/add">
        <Button variant="contained" className="!bg-amber-900 !hover:bg-amber-950 !capitalize !font-bold !rounded-xl !px-8 !py-3 !shadow-lg !shadow-amber-900/20">
          Add New Sub-Category
        </Button>
        </Link>
      </div>

      <TableContainer component={Paper} elevation={0}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead className="bg-stone-50/50">
            <TableRow>
              <TableCell padding="checkbox"><Checkbox /></TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-[10px] tracking-widest">Category Image</TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-[10px] tracking-widest">Parent Category</TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-[10px] tracking-widest">Sub-Category Name</TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-[10px] tracking-widest text-center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
              <TableRow  hover className="transition-colors">
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-14 h-14 rounded-xl border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="parent-cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-bold text-stone-700">Single Origin</TableCell>
                <TableCell>
                  {/* The Material UI Chip [33:52] */}
                  <Chip 
                    label="Dark Roast" 
                    color="primary" 
                    className="bg-amber-900 font-bold px-2 rounded-lg" 
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <div className="flex justify-center gap-3">
                    <Button size="small" className="!min-w-0 p-2.5 !bg-blue-50 !text-blue-600 !rounded-xl !hover:bg-blue-100 !transition-all"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2.5 !bg-red-50 !text-red-600 !rounded-xl !hover:bg-red-100 !transition-all"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default SubCategoryList;