import React, { createContext, useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Header from "./Componet/Header/Header";
import Sidebar from "./Componet/Sidbar/Sidebar";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Products from "./pages/Products/Products";
import AddProductForm from "./pages/Products/AddProduct";
import CategoryList from "./pages/Category/category";
import AddCategory from "./pages/Category/Addcategory";
import SubCategoryList from "./pages/Sub-Category/Subcategory";
import AddSubCategory from "./pages/Sub-Category/Addsubcat";
import UserList from "./pages/User/User";
import OrderList from "./pages/Order/Order";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import VerifyAccount from "./pages/verify/Verify";
import ChangePassword from "./pages/verify/ChagePassword";

import { toast } from "react-toastify";
import EditProduct from "./pages/Products/Editproduct";

export const MyContext = createContext();

const App = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [isOpenFullScreen, setIsOpenFullScreen] = useState(false);

  const openAlertBox = (status, msg) => {
    if (status === "success") toast.success(msg);
    else toast.error(msg);
  };

  // ✅ Load user info on page refresh
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      setIsLogin(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <Dashboard />
            </div>
          </div>
        </section>
      ),
    },
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "/forgotpass", element: <ForgotPassword /> },
    { path: "/otp", element: <VerifyAccount /> },
    { path: "/changepass", element: <ChangePassword /> },

    {
      path: "/products",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <Products />
            </div>
          </div>
        </section>
      ),
    },
    { path: "/add-product", element: <AddProductForm /> },
    { path: "products/edit/:id", element: <EditProduct /> },

    {
      path: "/categories",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <CategoryList />
            </div>
          </div>
        </section>
      ),
    },
    { path: "/category/add", element: <AddCategory /> },

    {
      path: "/category/subCat",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <SubCategoryList />
            </div>
          </div>
        </section>
      ),
    },
   
    { path: "/edit-product/:id", element: <EditProduct /> },

    {
      path: "/users",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <UserList />
            </div>
          </div>
        </section>
      ),
    },

    {
      path: "/orders",
      element: (
        <section className="main">
          <Header />
          <div className="contentMain flex">
            <div className="sidebarWrapper w-[18%]">
              <Sidebar />
            </div>
            <div className="contentRight py-4 px-4 w-[75%] ">
              <OrderList />
            </div>
          </div>
        </section>
      ),
    },
  ]);

  const contextValue = {
    isLogin,
    setIsLogin,
    user,
    setUser,
    isOpenFullScreen,
    setIsOpenFullScreen,
    openAlertBox,
  };

  return (
    <MyContext.Provider value={contextValue}>
      <RouterProvider router={router} />
    </MyContext.Provider>
  );
};

export default App;