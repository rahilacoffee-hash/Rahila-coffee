import React, { useState } from 'react';
import { Button, TextField, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff, LockOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const ChangePassword = () => {
  const [showPass, setShowPass]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState("");
  const [formFields, setFormFields]   = useState({
    newPassword: "", confirmPassword: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormFields({ ...formFields, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formFields.newPassword || !formFields.confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (formFields.newPassword !== formFields.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formFields.newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    const email = localStorage.getItem("pendingEmail");
    if (!email) {
      setError("Session expired. Please try forgot password again.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/user/reset-password", {
        email,
        newPassword: formFields.newPassword,
        confirmPassword: formFields.confirmPassword,
      });

      if (res.data.success) {
        localStorage.removeItem("pendingEmail");
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-[#f1f1f1] px-4">
      <div className="w-full max-w-[450px] bg-white p-10 md:p-12 rounded-[32px] shadow-sm border border-stone-100">

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-900">
            <LockOutlined fontSize="large" />
          </div>
          <h2 className="text-2xl font-black text-stone-800 tracking-tight">Set New Password</h2>
          <p className="text-sm text-stone-400 mt-2 font-medium leading-relaxed">
            Create a strong password for your account.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">
              New Password
            </label>
            <TextField
              fullWidth
              name="newPassword"
              type={showPass ? "text" : "password"}
              value={formFields.newPassword}
              onChange={handleChange}
              placeholder="Min. 8 characters"
              InputProps={{
                className: "rounded-2xl h-14 bg-stone-50 border-none",
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)}>
                      {showPass ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">
              Confirm New Password
            </label>
            <TextField
              fullWidth
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              value={formFields.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat password"
              InputProps={{
                className: "rounded-2xl h-14 bg-stone-50 border-none",
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirm(!showConfirm)}>
                      {showConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </div>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            className="!bg-amber-900 hover:!bg-amber-950 !h-14 !rounded-2xl !font-bold !capitalize !text-lg"
          >
            {loading ? "Updating..." : "Update & Sign In"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ChangePassword;