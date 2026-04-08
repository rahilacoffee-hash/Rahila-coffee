import React, { useState, useContext, useEffect } from "react";
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import { Facebook, Visibility, VisibilityOff } from "@mui/icons-material";
import { MyContext } from "../../App";
import { Link, NavLink, useNavigate } from "react-router-dom";
import LoadingButton from "@mui/lab/LoadingButton";
import { FcGoogle } from "react-icons/fc";
import api from "../../api/axios";

const Login = () => {
  const navigate = useNavigate();
  const context = useContext(MyContext);

  const [formFields, setFormFields] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingFB, setLoadingFB] = useState(false);

  // ✅ Redirect if already logged in
  useEffect(() => {
    if (context?.isLogin) {
      navigate("/"); // redirect to dashboard/home
    }
  }, [context?.isLogin]);

  const handleChange = (e) => {
    setFormFields({ ...formFields, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formFields.email || !formFields.password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/user/login", {
        email: formFields.email,
        password: formFields.password,
      });

      if (!res.data.success) {
        setError(res.data.message || "Login failed");
        return;
      }

      const { accessToken, refreshToken } = res.data.data;

      // Save tokens
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Fetch user details
      const userRes = await api.get("/user/user-details");
      const user = userRes.data.data;

      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Update context
      context.setIsLogin(true);
      context.setUser?.(user);

      // ✅ Show toast
      context.openAlertBox?.("success", "Login successful!");

      // ✅ Redirect based on role
      if (user.role === "ADMIN") navigate("/admin");
      else navigate("/");

    } catch (err) {
      console.log("Login error:", err.response || err.message);
      setError(err.response?.data?.message || "Login failed");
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
      <div className="absolute inset-0 opacity-5 bg-[url('/pattern.png')] pointer-events-none" />

      <header className="relative z-50 flex justify-between items-center p-6 w-full">
        <Link to="/">
          <h1 className="text-[2rem] font-bold">☕ Rahila Coffee</h1>
        </Link>

        <nav className="flex gap-2">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive
                ? "bg-amber-900 text-white px-4 py-2 rounded-full"
                : "text-stone-600 px-4 py-2"
            }
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              isActive
                ? "bg-amber-900 text-white px-4 py-2 rounded-full"
                : "text-stone-600 px-4 py-2"
            }
          >
            Sign Up
          </NavLink>
        </nav>
      </header>

      <div className="flex items-center justify-center">
        <div className="w-full max-w-[500px] bg-white p-10 shadow-xl border">
          <h2 className="text-3xl font-bold text-amber-900 text-center">
            Welcome Back
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center mt-3">{error}</p>
          )}

          <div className="flex flex-col gap-3 mt-6">
            <LoadingButton
              loading={loadingGoogle}
              startIcon={<FcGoogle />}
              variant="outlined"
              className="!h-12"
              onClick={handleGoogleLogin}
            >
              Sign in with Google
            </LoadingButton>

            <LoadingButton
              loading={loadingFB}
              startIcon={<Facebook />}
              variant="outlined"
              className="!h-12"
              onClick={handleFBLogin}
            >
              Sign in with Facebook
            </LoadingButton>
          </div>

          <div className="flex py-5 items-center">
            <div className="flex-grow border-t"></div>
            <span className="mx-4 text-xs">OR</span>
            <div className="flex-grow border-t"></div>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              value={formFields.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full h-12 px-4 border rounded-lg"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formFields.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full h-12 px-4 border rounded-lg"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[10px]"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <FormControlLabel control={<Checkbox />} label="Remember me" />
              <Link to="/forgot-password" className="text-amber-900 text-sm">
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              fullWidth
              disabled={loading}
              className="!bg-amber-900 !text-white h-12"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;