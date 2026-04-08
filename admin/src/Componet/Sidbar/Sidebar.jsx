import React, { useState } from "react";
import { Link } from "react-router-dom";
import image from "../../assets/image.png";
import Button from "@mui/material/Button";
import { TbLayoutDashboard } from "react-icons/tb";
import { FaUsers } from "react-icons/fa";
import { RiProductHuntLine } from "react-icons/ri";
import { BiSolidCategory } from "react-icons/bi";
import { IoBagCheckOutline } from "react-icons/io5";
import { VscSignOut } from "react-icons/vsc";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import { Collapse } from "react-collapse";

const Sidebar = () => {
  const [subProduct, setSubProduct] = useState(null);

  const isOpenProdu = (index) => {
    setSubProduct(index);
  };

  const [subcat, setSubcat] = useState(null);

  const isOpenCat = (index) => {
    setSubcat(index);
  };
  return (
    <>
      <div className="sidebar fixed top-0 left-0 bg-[#f1f1f1] w-[15%] h-full border-r border-gray-300 py-2 px-3">
        <div className="py-2 w-full ">
          <Link to="/">
            <h1 className=" logo text-[2rem] font-bold">☕ Rahila Coffee</h1>
          </Link>
        </div>

        <ul className="mt-4">
          <li>
            <Link to="/">
            <Button className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2">
              <TbLayoutDashboard className="text-[20px]" /> Dashboard
            </Button>
            </Link>
          </li>

          <li>
            <Link to="/users">
            <Button className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2">
              <FaUsers className="text-[20px]" /> Users
            </Button>
            </Link>
          </li>
          {/* product */}
          <li>
            <Button
              className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2"
              onClick={() => isOpenProdu(!subProduct)}
            >
              <RiProductHuntLine className="text-[20px]" /> Products
              <span className="ml-auto  w-[30px] h-[30px] flex items-center justify-center">
                {subProduct === true ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </Button>

            <Collapse isOpened={subProduct}>
              <ul className="w-full">
                  
                <li className="w-full">
                   <Link to="/products">
                  <Button className="!text-gray-600 !capitalize !justify-start !w-full !text-[15px] !font-[800] !pl-9 flex gap-3">
                    - Product List
                  </Button>
                  </Link>
                </li>

               
              </ul>
            </Collapse>
          </li>
          {/* category */}
          <li>
            <Button
              className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2"
              onClick={() => isOpenCat(!subcat)}
            >
              <BiSolidCategory className="text-[20px]" /> Category
              <span className="ml-auto  w-[30px] h-[30px] flex items-center justify-center">
                {subcat === true ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </Button>

            <Collapse isOpened={subcat}>
              <ul className="w-full">
                <li className="w-full">
                   <Link to="/Categories">
                  <Button className="!text-gray-600 !capitalize !justify-start !w-full !text-[15px] !font-[800] !pl-9 flex gap-3">
                    - Category List
                  </Button>
                  </Link>
                </li>

                <li className="w-full">
                  <Link to="/Category/add">
                  <Button className="!text-gray-600 !capitalize !justify-start !w-full !text-[15px] !font-[800] !pl-9 flex gap-3">
                    - Add A category
                  </Button>
                  </Link>
                </li>
              </ul>
            </Collapse>
          </li>
          {/* order */}
          <li>
             <Link to="/orders">
            <Button className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2">
              <IoBagCheckOutline className="text-[20px]" /> Order
            </Button>
            </Link>
          </li>
          {/* signout */}
          <li>
              <Link to="/">
            <Button className="w-full !capitalize !justify-start flex gap-3 !text-[15px] !text-slate-900 !font-[600] !items-center !py-2">
              <VscSignOut className="text-[20px]" /> Signout
            </Button>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
