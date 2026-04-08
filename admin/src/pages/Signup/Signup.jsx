import React, { useState, useContext } from "react";
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import { Visibility, VisibilityOff, Facebook } from "@mui/icons-material";
import { FcGoogle } from "react-icons/fc";
import { MyContext } from "../../App";
import { Link, NavLink, useNavigate } from "react-router-dom";
import LoadingButton from "@mui/lab/LoadingButton";
import api from "../../api/axios";

const Signup = () => {
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(MyContext);

  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingFB, setLoadingFB] = useState(false);

  const handleChange = (e) => {
    setFormFields({ ...formFields, [e.target.name]: e.target.value });
  };

  // ✅ CONNECTED TO BACKEND
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!formFields.name || !formFields.email || !formFields.password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/user/register", {
        name: formFields.name,
        email: formFields.email,
        password: formFields.password,
      });

      if (res.data.success) {
        localStorage.setItem("pendingEmail", formFields.email);

        // Navigate to OTP verification
        navigate("/otp");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setLoadingGoogle(true);
    setTimeout(() => setLoadingGoogle(false), 2000);
  };

  const handleFBLogin = () => {
    setLoadingFB(true);
    setTimeout(() => setLoadingFB(false), 2000);
  };

  return (
    <section className="fixed inset-0 bg-stone-50 overflow-y-auto">
      <div className="absolute inset-0 opacity-5 bg-[url('/pattern.png')] bg-repeat pointer-events-none" />

      {/* Header */}
      <header className="relative z-50 flex justify-between items-center p-6 w-full">
        <Link to="/">
          <h1 className="logo text-[2rem] font-bold">☕Rahila Coffee</h1>
        </Link>
        <nav className="flex gap-2">
          <NavLink to="/login" className="text-stone-600 px-4 py-2">Login</NavLink>
          <NavLink to="/signup" className="bg-amber-900 text-white px-4 py-2 rounded-full">Sign Up</NavLink>
        </nav>
      </header>

      {/* Form */}
      <div className="flex items-center justify-center">
        <div className="relative z-10 w-full max-w-[500px] bg-white p-10 shadow-xl border">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-amber-900">Create An Account</h2>
          </div>

          {error && <p className="text-red-500 text-sm text-center mb-3">{error}</p>}

          {/* Social */}
          <div className="flex flex-col gap-3 mb-4">
            <LoadingButton
              onClick={handleGoogleLogin}
              loading={loadingGoogle}
              startIcon={<FcGoogle />}
              variant="outlined"
            >
              Sign up with Google
            </LoadingButton>

            <LoadingButton
              onClick={handleFBLogin}
              loading={loadingFB}
              startIcon={<Facebook />}
              variant="outlined"
            >
              Sign up with Facebook
            </LoadingButton>
          </div>

          <div className="flex py-5 items-center">
            <div className="flex-grow border-t"></div>
            <span className="mx-4 text-xs">Or email</span>
            <div className="flex-grow border-t"></div>
          </div>

          {/* Form Fields */}
          <form className="space-y-4" onSubmit={handleSignup}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formFields.name}
              onChange={handleChange}
              className="w-full h-12 px-4 border rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formFields.email}
              onChange={handleChange}
              className="w-full h-12 px-4 border rounded-lg"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formFields.password}
                onChange={handleChange}
                className="w-full h-12 px-4 border rounded-lg"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>

            <FormControlLabel
              control={<Checkbox size="small" />}
              label="Remember me"
            />

            <Button
              type="submit"
              fullWidth
              disabled={loading}
              className="!bg-amber-900 !text-white h-12"
            >
              {loading ? "Creating account..." : "Sign up"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Signup;