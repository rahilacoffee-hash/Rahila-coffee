import React, { useState } from "react";
import { MenuItem, Select, Button, TextField, FormControl, InputLabel, Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import { Category, Home } from "@mui/icons-material";

const AddSubCategory = () => {
  const [parentCategory, setParentCategory] = useState("");

  return (
 
         <div className="p-4 md:p-8 max-w-5xl mx-auto">
             {/* Breadcrumbs for Navigation Clarity */}
             <div className="mb-6">
               <Breadcrumbs aria-label="breadcrumb" className="text-sm">
                 <Link to="/" className="flex items-center text-stone-500 hover:text-amber-900">
                   <Home fontSize="small" className="mr-1" /> Dashboard
                 </Link>
                 <Link to="/category/subCat" className="flex items-center text-stone-500 hover:text-amber-900">
                   <Category fontSize="small" className="mr-1" /> Sub-Category
                 </Link>
                 <span className="text-stone-800 font-bold">Add Sub-Category</span>
               </Breadcrumbs>
             </div>
    <div className="p-8 bg-white rounded-3xl shadow-sm border border-stone-100 max-w-4xl mx-auto">
     
      <div className="mb-10">
        <h2 className="text-2xl font-black text-stone-800">New Sub-Category</h2>
        <p className="text-sm text-stone-400 mt-1">Associate a new product grouping with a parent category.</p>
      </div>
      
      <form className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Parent Dropdown [37:35] */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-tighter ml-1">Parent Category</label>
            <FormControl fullWidth size="small">
              <Select
                value={parentCategory}
                onChange={(e) => setParentCategory(e.target.value)}
                displayEmpty
                className="rounded-xl h-12 bg-stone-50 border-none"
              >
                <MenuItem value="" disabled>Select Parent...</MenuItem>
                <MenuItem value="coffee">Single Origin</MenuItem>
                <MenuItem value="equipment">Blends</MenuItem>
                <MenuItem value="equipment">Espresso</MenuItem>
                <MenuItem value="equipment">Cold Brew</MenuItem>
                <MenuItem value="equipment">Equipment</MenuItem>
                <MenuItem value="equipment">Liquor & Sweets</MenuItem>
                <MenuItem value="equipment">Coffee Ground</MenuItem>
                <MenuItem value="equipment">E.S.E Pods</MenuItem>
              </Select>
            </FormControl>
          </div>

          {/* Sub-Category Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-tighter ml-1">Sub-Category Name</label>
            <TextField 
              fullWidth 
              size="small"
              placeholder="e.g. French Press" 
              variant="outlined" 
              InputProps={{ className: "rounded-xl h-12 bg-white" }}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-8 border-t border-stone-50">
          <Button variant="contained" className="!bg-amber-900 hover:!bg-amber-950 !px-12 !py-3 !rounded-2xl !font-bold !capitalize !shadow-lg !shadow-amber-900/20">
            Save Sub-Category
          </Button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default AddSubCategory;