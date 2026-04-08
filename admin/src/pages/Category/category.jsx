import React from "react";
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Checkbox } from "@mui/material";
import { Edit, Delete, Visibility } from "@mui/icons-material";
import { Link } from "react-router-dom";

const CategoryList = () => {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm border border-stone-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-stone-800">Category List</h2>
       <Link to="/category/add">
        <Button variant="contained" className="!bg-amber-900 hover:!bg-amber-950 !capitalize !font-bold !rounded-lg !px-6">
          Add New Category
        </Button>
       </Link>
      </div>

      <TableContainer component={Paper} elevation={0} className="border border-stone-50">
        <Table sx={{ minWidth: 650 }}>
          <TableHead className="bg-stone-50">
            <TableRow>
              <TableCell padding="checkbox"><Checkbox /></TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-xs">Image</TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-xs">Category Name</TableCell>
              <TableCell className="font-bold text-stone-500 uppercase text-xs">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
           
              <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Single Origin</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Blends</TableCell>
                  <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Espresso</TableCell>
                   <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Cold Brew</TableCell>
                  <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Equipment</TableCell>
                  <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Liquor & Sweets</TableCell>
                   <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

                <TableRow>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg border border-stone-100 overflow-hidden bg-stone-50">
                    <img src="https://via.placeholder.com/150" alt="cat" className="w-full h-full object-cover" />
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-stone-700">Coffee Ground</TableCell>
                   <TableCell>
                  <div className="flex gap-2">
                    <Button size="small" className="!min-w-0 !p-2 !bg-green-50 !text-green-600 !rounded-lg hover:!bg-green-100"><Visibility fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-blue-50 !text-blue-600 !rounded-lg hover:!bg-blue-100"><Edit fontSize="small" /></Button>
                    <Button size="small" className="!min-w-0 !p-2 !bg-red-50 !text-red-600 !rounded-lg hover:!bg-red-100"><Delete fontSize="small" /></Button>
                  </div>
                </TableCell>
              </TableRow>

         
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default CategoryList;