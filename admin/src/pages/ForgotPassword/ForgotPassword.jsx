// ── ForgotPassword.jsx ──────────────────────────────────────────
import React, { useState } from 'react';
import { Button, TextField } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { MailOutline } from '@mui/icons-material';
import api from '../../api/axios';

export const ForgotPassword = () => {
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [sent, setSent]       = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email) { setError("Please enter your email"); return; }

    setLoading(true);
    try {
      const res = await api.post("/user/forgot-password", { email });
      if (res.data.success) {
        localStorage.setItem("pendingEmail", email);
        setSent(true);
        // Go to OTP verify after 1.5s
        setTimeout(() => navigate("/verify-forgot"), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-[#f1f1f1] px-4">
      <div className="w-full max-w-[450px] bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-stone-100">

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-900">
            <MailOutline fontSize="large" />
          </div>
          <h2 className="text-2xl font-black text-stone-800">Forgot Password?</h2>
          <p className="text-sm text-stone-400 mt-2 font-medium">
            Enter your email to receive a reset OTP.
          </p>
        </div>

        {sent ? (
          <div className="text-center">
            <p className="text-green-600 font-semibold mb-4">OTP sent! Redirecting...</p>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">
                Registered Email
              </label>
              <TextField
                fullWidth
                variant="outlined"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. hello@rahila.com"
                InputProps={{
                  className: "rounded-2xl h-14 bg-stone-50 border-none focus-within:bg-white transition-all"
                }}
              />
            </div>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              className="!bg-amber-900 hover:!bg-amber-950 !h-14 !rounded-2xl !font-bold !capitalize !text-lg !shadow-lg !shadow-amber-900/20"
            >
              {loading ? "Sending..." : "Send OTP"}
            </Button>

            <div className="text-center pt-4">
              <p className="text-sm text-stone-500 font-medium">
                Remembered?{" "}
                <Link to="/login" className="text-amber-900 font-black hover:underline underline-offset-4">
                  Back to Sign In
                </Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;