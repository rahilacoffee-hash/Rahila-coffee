import React, { useContext } from "react";
import Button from "@mui/material/Button";
import { RiMenu2Line } from "react-icons/ri";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { FaRegBell } from "react-icons/fa";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import { MyContext } from "../../App";
import { NavLink, useNavigate } from "react-router-dom";
import { FaRegUser } from "react-icons/fa6";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: 2,
    top: 6,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const Header = () => {
  const context = useContext(MyContext);
  const navigate = useNavigate();
  const [anchorMyAcc, setAnchorMyAcc] = React.useState(null);

  const openMyACC = Boolean(anchorMyAcc);
  const handleClickMyAcc = (event) => setAnchorMyAcc(event.currentTarget);
  const handleCloseMyAcc = () => setAnchorMyAcc(null);

  const handleLogout = () => {
    // Clear tokens and user
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Update context
    context.setIsLogin(false);
    context.setUser(null);

    // Close menu and navigate
    handleCloseMyAcc();
    navigate("/login");
  };

  return (
    <header className="w-full h-[50px] py-2 shadow-md pl-80 pr-7 bg-[#f1f1f1] flex items-center justify-between">
      {/* Menu Button */}
      <div>
        <Button className="!w-[40px] !h-[40px] !rounded-full !min-w-[40px] !text-black">
          <RiMenu2Line className="text-[18px] text-gray-900" />
        </Button>
      </div>

      {/* Right Section */}
      <div className="w-[40%] flex items-center justify-end gap-4">
        <IconButton aria-label="notifications">
          <StyledBadge badgeContent={4} color="secondary">
            <FaRegBell />
          </StyledBadge>
        </IconButton>

        {context.isLogin ? (
          <div className="relative">
            <div
              className="!rounded-full w-[40px] h-[40px] overflow-hidden cursor-pointer"
              onClick={handleClickMyAcc}
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5gv6VVdtAGLqBK9MXIBOUGJ-hWeVdiiN-3Q&s"
                alt="profile"
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <Menu
              anchorEl={anchorMyAcc}
              open={openMyACC}
              onClose={handleCloseMyAcc}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    overflow: "visible",
                    filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                    mt: 1.5,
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
              <MenuItem className="flex items-center gap-3">
                <div className="w-[35px] h-[35px] overflow-hidden rounded-full">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5gv6VVdtAGLqBK9MXIBOUGJ-hWeVdiiN-3Q&s"
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  {/* ✅ Safe optional chaining */}
                  <h3 className="text-[16px] font-bold leading-5">
                    {context.user?.name || "User"}
                  </h3>
                  <p className="text-[13px] font-[400] opacity-70">
                    {context.user?.email || "No Email"}
                  </p>
                </div>
              </MenuItem>

              <Divider />

              <MenuItem
                onClick={handleLogout}
                className="flex items-center gap-3 text-red-600"
              >
                <FaRegUser className="text-[18px]" />
                <span className="text-[14px]">Sign Out</span>
              </MenuItem>
            </Menu>
          </div>
        ) : (
          <NavLink
            to="/login"
            className="bg-amber-900 text-white px-4 py-2 rounded-full text-sm"
          >
            Login
          </NavLink>
        )}
      </div>
    </header>
  );
};

export default Header;