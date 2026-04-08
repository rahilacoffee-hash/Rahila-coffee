import React, { useState } from "react";
import { Button } from "@mui/material";
import { VerifiedUserOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const VerifyAccount = () => {
  const [otpArray, setOtpArray] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const pendingEmail = localStorage.getItem("pendingEmail") || "your email";

  // Handle OTP input change
  const handleChange = (value, index) => {
    const newOtp = [...otpArray];
    newOtp[index] = value.slice(-1); // only 1 digit
    setOtpArray(newOtp);
  };

  // Combine OTP
  const otp = otpArray.join("");

  // ✅ CONNECTED TO BACKEND
  const VerifyOTP = async (e) => {
    e.preventDefault();
    setError("");

    if (otp.length < 6) {
      setError("Please enter complete OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/user/verifyEmail", {
        email: pendingEmail,
        otp,
      });

      if (res.data.success) {
        localStorage.removeItem("pendingEmail");
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-[#f1f1f1] px-4">
      <div className="w-full max-w-[500px] bg-white p-10 md:p-14 rounded-[40px] shadow-sm border text-center">
        
        {/* Icon */}
        <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-900">
          <VerifiedUserOutlined style={{ fontSize: "40px" }} />
        </div>

        <h2 className="text-2xl font-black">Verify Your Email</h2>
        <p className="text-sm text-stone-400 mt-2 mb-6">
          OTP sent to <br />
          <span className="text-amber-900 font-bold">{pendingEmail}</span>
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        {/* ✅ FORM */}
        <form onSubmit={VerifyOTP}>
          {/* OTP Inputs */}
          <div className="flex justify-between gap-3 mb-6">
            {otpArray.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                value={digit}
                maxLength="1"
                onChange={(e) => handleChange(e.target.value, idx)}
                className="w-full h-16 border-2 rounded-2xl text-center text-2xl font-bold focus:border-amber-900 outline-none"
              />
            ))}
          </div>

          {/* ✅ FIX: use type="submit" */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            className="!bg-amber-900 !h-14 !rounded-2xl !font-bold"
          >
            {loading ? "Verifying..." : "Verify & Proceed"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-stone-400">
          Didn't receive the code? <br />
          <button className="text-amber-900 font-bold">
            Resend New Code
          </button>
        </p>
      </div>
    </section>
  );
};

export default VerifyAccount;