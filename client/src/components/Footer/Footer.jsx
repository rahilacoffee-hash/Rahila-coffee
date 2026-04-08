import React from "react";
import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturnLight } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { LiaGiftSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";
import { GrChatOption } from "react-icons/gr";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { FaFacebookF } from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";
import { FaPinterestP } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import payment1 from "../../assets/payment1.svg"

const Footer = () => {
  return (
    <>
      <footer className="py-6">
        <div className="container">
          <div className="flex items-center justify-center gap-2 py-8 pb-8">
            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <LiaShippingFastSolid className="text-white text-[50px] transition-all duration-300 group-hover:text-[#572602] group-hover:-translate-y-1 " />
              <h3 className=" text-[16px] font-[600] text-white mt-3">
                Free Shipping
              </h3>
              <p className=" text-[12px] font-[400] text-white">
                For all Orders over $50
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <PiKeyReturnLight className="text-white text-[50px] transition-all duration-300 group-hover:text-[#572602] group-hover:-translate-y-1 " />
              <h3 className=" text-[16px] font-[600] text-white mt-3">
                30 Days Return
              </h3>
              <p className=" text-[12px] font-[400] text-white">
                For an exchange product
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <GiWallet className="text-white text-[50px] transition-all duration-300 group-hover:text-[#572602] group-hover:-translate-y-1 " />
              <h3 className=" text-[16px] font-[600] text-white mt-3">
                Secured Payment
              </h3>
              <p className=" text-[12px] font-[400] text-white">
                Payment Cards Accepted
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <LiaGiftSolid className="text-white text-[50px] transition-all duration-300 group-hover:text-[#572602] group-hover:-translate-y-1 " />
              <h3 className=" text-[16px] font-[600] text-white mt-3">
                Special Gift
              </h3>
              <p className=" text-[12px] font-[400] text-white">
                Our First product Order
              </p>
            </div>

            <div className="col flex items-center justify-center flex-col group w-[15%]">
              <BiSupport className="text-white text-[50px] transition-all duration-300 group-hover:text-[#572602] group-hover:-translate-y-1 " />
              <h3 className=" text-[16px] font-[600] text-white mt-3">
                Support 24/7
              </h3>
              <p className=" text-[12px] font-[400] text-white">
                Contact Us Anytime
              </p>
            </div>
          </div>
          <hr />

          <div className="footer flex  text-white py-8">
            <div className="part1 w-[25%] border-r border-[#5b2b09] ">
              <h2 className="text-[18px] font-[600] mb-4">Contact Us</h2>
              <p className="text-[13px] font-[400]">
                Rahila Cafe-The MAll Dubia <br /> 607-union Trade Center
                -Nigeria
              </p>

              <Link
                className="link text-[13px]"
                to="mailto:info@rahilacafe
                .com"
              >
                sales@rahilacafe.com
              </Link>

              <p className="text-[22px] text-[#a0522d] font-[600] mt-3 mb-5 ">
                (+234) 7042-548-724
              </p>

              <div className="flex items-center gap-2">
                <GrChatOption className="text-[50px] text-[#a0522d] " />
                <h3 className="text-[16px] font-[600]">
                  Online Chat
                  <br />
                  Get Expert Help
                </h3>
              </div>
            </div>

            <div className="part2 w-[40%]  flex pl-8">
              <div className="part2_col1 w-[50%]">
                <h2 className="text-[18px] font-[600] mb-4">Products </h2>

                <ul className="list">
                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Prices drop
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      New products
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Best Sales
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/contact">
                      Contact Us
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Sitemap
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Stores
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="part2_col2 w-[50%]">
                <h2 className="text-[18px] font-[600] mb-4">Our Company </h2>

                <ul className="list">
                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Delivery
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Legal Notice
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Terms And Condition Of Use
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/about">
                      About Us
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Secure Payment
                    </Link>
                  </li>

                  <li className="list-none text-[14px] w-full mb-2">
                    <Link className="link" to="/">
                      Login
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="part2 w-[35%] flex pl-8 flex-col pr-8 ">
              <h2 className=" text-[18px] font-[600] mb-4">Stay Updated</h2>
              <p className="text-[13px]">
                Subscribe to our newsletter for exclusive offers and coffee tips
              </p>

              <form className="mt-5">
                <input
                  type="text"
                  placeholder="Your email address"
                  className="w-full h-[45px] border outline-none pl-4 pr-4 rounded-sm mb-4 focus:border-[#000]"
                />
                <Button className="btn-org ">Subscribe</Button>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="I agree to the terms and condition and the privacy policy"
                />
              </form>
            </div>
          </div>
        </div>
      </footer>

      <div className="bottomStrip border-t border-[#572602] py-3 ">
        <div className="container flex items-center justify-between">
          <ul className="flex items-center justify-between gap-2">
            <li className="list-none text-white">
              <Link
                to="/"
                target="_blank"
                className="w-[35px] h-[35px] rounded-full border border-[#572602] flex items-center justify-center group hover:bg-[#572602] transition-all "
              >
                <FaFacebookF className="text-[15px]  group-hover:text-[#000]" />
              </Link>
            </li>

            <li className="list-none text-white">
              <Link
                to="/"
                target="_blank"
                className="w-[35px] h-[35px] rounded-full border border-[#572602] flex items-center justify-center group hover:bg-[#572602] transition-all "
              >
                <AiOutlineYoutube className="text-[15px]  group-hover:text-[#000]" />
              </Link>
            </li>

            <li className="list-none text-white">
              <Link
                to="/"
                target="_blank"
                className="w-[35px] h-[35px] rounded-full border border-[#572602] flex items-center justify-center group hover:bg-[#572602] transition-all "
              >
                <FaPinterestP className="text-[15px]  group-hover:text-[#000]" />
              </Link>
            </li>

            <li className="list-none text-white">
              <Link
                to="/"
                target="_blank"
                className="w-[35px] h-[35px] rounded-full border border-[#572602] flex items-center justify-center group hover:bg-[#572602] transition-all "
              >
                <FaInstagram className="text-[15px]  group-hover:text-[#000]" />
              </Link>
            </li>
          </ul>

          <p className="text-white text-[13px] mb-0">
            © 2026 Rahila Cafe All rights reserved.
          </p>





          <div className="flex items-center flex-col">
            <p className="text-gray-400 text-xs">Payment Methods:</p>
               <img src={payment1} alt="image" className="w-[200px]" />
          </div>
        </div>
      </div>
   
    </>
  );
};

export default Footer;
