import React from 'react';
import { Button, TextField, Breadcrumbs } from '@mui/material';
import { CloudUpload, Home, Category } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AddProductForm = () => {
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      {/* Breadcrumbs for Navigation Clarity */}
      <div className="mb-6">
        <Breadcrumbs aria-label="breadcrumb" className="text-sm">
          <Link to="/" className="flex items-center text-stone-500 hover:text-amber-900">
            <Home fontSize="small" className="mr-1" /> Dashboard
          </Link>
          <Link to="/categories" className="flex items-center text-stone-500 hover:text-amber-900">
            <Category fontSize="small" className="mr-1" /> Category
          </Link>
          <span className="text-stone-800 font-bold">Add Category</span>
        </Breadcrumbs>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100 bg-stone-50/50">
          <h2 className="text-xl font-bold text-stone-800">Add New Product</h2>
        </div>

        <form className="p-8 space-y-10">
          <div className="w-full md:w-1/3">
            <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 ml-1">
              Category Name
            </label>
            <TextField 
              fullWidth 
              variant="outlined" 
              placeholder="e.g. Whole Bean Coffee"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: '#fff'
                }
              }}
            />
          </div>

          {/* Section 2: Category Image/Icon [24:47] */}
          <div>
            <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-4 ml-1">
              Category Image
            </label>
            <div className="border-2 border-dashed border-stone-200 rounded-3xl p-12 flex flex-col items-center justify-center bg-stone-50 hover:bg-stone-100 transition-all cursor-pointer group">
              <div className="bg-white p-5 rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <CloudUpload className="text-amber-900" fontSize="large" />
              </div>
              <p className="text-sm font-bold text-stone-700">Click to upload icon</p>
              <p className="text-xs text-stone-400 mt-2">Recommended: SVGs or Transparent PNGs (512x512)</p>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t border-stone-50">
            <Button className="!text-stone-400 !font-bold !capitalize !px-8">
              Discard
            </Button>
            <Button 
              variant="contained" 
              className="!bg-amber-900 hover:!bg-amber-950 !px-12 !py-3 !rounded-2xl !font-bold !capitalize !shadow-lg !shadow-amber-900/20 !transition-all !active:scale-95"
            >
              Publish Category
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductForm;