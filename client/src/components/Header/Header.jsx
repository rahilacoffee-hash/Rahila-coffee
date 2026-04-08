import React, { useState } from "react";
import { Link } from "react-router-dom";
import Search from "../Search/Search";
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { IoMdHeartEmpty } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoGitCompareOutline } from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";
import Navigation from "./Navigation/Navigation";
import Profile from "./Account/Profile";
import { useContext } from "react";
import { MyContext } from "../../App";
import { FaRegUser } from "react-icons/fa";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { MdOutlineLogout } from "react-icons/md";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -1,
    top: 3,
    border: `2px solid #371903`,
    padding: "0 4px",
    background: "#D4A853",
  },
}));

const Header = () => {
 const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1)}
  
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const context = useContext(MyContext);

  return (
    <header className="bg-white">
      {/* top strip */}
      <div className="bg-[#fff8dc] top-strip py-2 border-t-[1px] border-gray-100 border-b-[1px] ">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="col1 w-[50%]">
              <p className="text-[14px] font-[500] ">
                Free shipping on orders over ₦100,000!
              </p>
            </div>

            <div className=" col2 flex items-center justify-end">
              <ul className="flex items-center gap-3">
                <li className="list-none">
                  <Link
                    to="/help-center"
                    className="text-[13px] link font-[500] transition "
                  >
                    Help Center
                  </Link>
                </li>

                <li className="list-none">
                  <Link
                    to="/order-tracking"
                    className="text-[13px] link font-[500] transition "
                  >
                    Order Tracking
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* hearder */}
      <div className="header py-3 border-[|A0522D] border-b-[1px]">
        <div className="container flex items-center justify-between gap-2">
          {/* Logo */}
          <div className="flex-shriMyContextnk-0">
            <Link to={"/"}>
              <h1 className="logo text-[1.5em] sm:text-[2em] font-bold text-[#D4A853]">
                ☕ Rahila Coffee
              </h1>
            </Link>
          </div>

          {/* Search — hidden on mobile, visible on md+ */}
          <div className="hidden md:flex flex-1 px-2">
            
          </div>

          {/* Icons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Search icon only on mobile */}

            {context.isLogin === false ? (
              <Profile />
            ) : (
              <>
                <Button
                  onClick={handleClick}
                  className="  !text-black MyAccount flex items-center gap-3 cursor-pointer"
                >
                  <Button className="!w-[40px] !h-[40px] !rounded-full !min-w-[40px] !bg-gray-200 ">
                    <FaRegUser className="text-[20px] text-[#D4A853]" />
                  </Button>

                  <div className="info flex flex-col">
                    <h4 className="text-white font-[500] text-[14px] mb-0 capitalize text-left justify-start">
                      {context.user?.name || "User"}
                    </h4>
                    <span className="text-[13px] font-[400] text-white capitalize text-left justify-start">
                       {context.user?.email || ""}
                    </span>
                  </div>
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  id="account-menu"
                  open={open}
                  onClose={handleClose}
                  onClick={handleClose}
                  slotProps={{
                    paper: {
                      elevation: 0,
                      sx: {
                        overflow: "visible",
                        filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                        mt: 1.5,
                        "& .MuiAvatar-root": {
                          width: 32,
                          height: 32,
                          ml: -0.5,
                          mr: 1,
                        },
                        "&::before": {
                          content: '""',
                          display: "block",
                          position: "absolute",
                          top: 0,
                          right: 14,
                          width: 10,
                          height: 10,
                          bgcolor: "background.paper",
                          transform: "translateY(-50%) rotate(45deg)",
                          zIndex: 0,
                        },
                      },
                    },
                  }}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                >
                  <Link to="/my-account" className="w-full block">
                    <MenuItem
                      onClick={handleClose}
                      className="flex gap-2 !py-2"
                    >
                      <FaRegUser className="text-[18px]" />
                      <span className="text-[14px]"> My account</span>
                    </MenuItem>
                  </Link>

                  <Link to="/my-orders" className="w-full block">
                    <MenuItem
                      onClick={handleClose}
                      className="flex gap-2 !py-2"
                    >
                      <IoMdHeartEmpty className="text-[18px]" />
                      <span className="text-[14px]"> Orders</span>
                    </MenuItem>
                  </Link>

                  <Link to="/my-list" className="w-full block">
                    <MenuItem
                      onClick={handleClose}
                      className="flex gap-2 !py-2"
                    >
                      <IoMdHeartEmpty className="text-[18px]" />
                      <span className="text-[14px]">List</span>
                    </MenuItem>
                  </Link>
                  <Link to="/logout" className="w-full block">
                    <MenuItem
                      onClick={handleClose}
                      className="flex gap-2 !py-2"
                    >
                      <MdOutlineLogout />
                      <span className="text-[14px]">Logout</span>
                    </MenuItem>
                  </Link>
                </Menu>
              </>
            )}

            <Tooltip title="Compare product">
              <IconButton aria-label="compare">
                <StyledBadge badgeContent={0} color="secondary">
                  <IoGitCompareOutline className="text-[#D4A853]" />
                </StyledBadge>
              </IconButton>
            </Tooltip>

            <Tooltip title="My Wishlist">
              <IconButton aria-label="wishlist">
                <StyledBadge badgeContent={1} color="secondary">
                  <IoMdHeartEmpty className="text-[#D4A853]" />
                </StyledBadge>
              </IconButton>
            </Tooltip>

           <div className="relative"  onClick={() => context.setOpennCartPanel(true)}>
        <MdOutlineShoppingCart size={24} className="text-[#d4A853]" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </div>
               


            {/* Shop Now — hidden on small mobile, show on sm+ */}
            <div className="hidden sm:block">
              <Link to="/ShopNow" className="link">
                <Button className="log !ml-2 !bg-[#A0522D] !text-[#f5f0eb] !font-bold !text-[15px]">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar — shows below navbar on small screens */}
        <div className="flex md:hidden px-3 pb-2">
          <Search />
        </div>
      </div>
     
    </header>
  );
};

export default Header;
