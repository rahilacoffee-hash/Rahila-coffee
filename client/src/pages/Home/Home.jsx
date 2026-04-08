import React from "react";
import HeroImg from "../../assets/hImage (1).png";
import HomeCatSlider from "../../components/HomeCatSlider/CatSlider";
import { TbTruckDelivery } from "react-icons/tb";
import AdsBannerSlider from "../../components/AdsBannerSlider/AdsBannerSlider";
import NavSwiper from "../../components/AdsBannerSlider/AutoAds";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductSlider from "../../components/product/ProductSlider";
import BlogCard from "../../components/Blog/Post";
import Footer from "../../components/Footer/Footer";
import CoffeeStories from "../Stories/CoffeeStories";

const Home = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      {/* Hero */}
      <div className="hero min-h-[550px] bg-[#F5F0EB] sm:min-h-[650px] flex items-center">
        <div className="container py-10 sm:py-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            {/* hero Text  */}{" "}
            <div className="flex flex-col gap-5 order-2 sm:order-1">
              {/* hero Badge */}
              <div className="w-fit px-4 py-1 bg-[#A0522D] !text-[#F5F0EB] rounded-full text-sm font-semibold tracking-wide">
                ☕ Premium Roasts · Abuja's Finest
              </div>
              {/* hero Heading */}
              <h1 className="text-5xl sm:text-6xl text-[#2C1A0E] lg:text-7xl font-bold leading-tight">
                We Serve <br />
                the Richest{" "}
                <span className="italic text-[#A0522D]">Coffee</span>
                <br />
                in the City
              </h1>

              {/* hero Subtitle */}
              <p className="text-base sm:text-lg max-w-md text-[#2C1A0E] her0p">
                Handpicked beans, expertly brewed. From espresso to cold brew —
                experience coffee the way it was meant to be.
              </p>
            </div>
            {/* Hero Image  */}
            <div className="flex justify-center items-center order-1 sm:order-2 relative">
              <div className="absolute w-[320px] h-[320px] bg-[#D4A853] sm:w-[420px] sm:h-[420px] rounded-full imgbg" />

              <img
                src={HeroImg}
                alt="Coffee beans"
                className="w-[280px] sm:w-[400px] sm:scale-110 mx-auto relative z-10 spin drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <NavSwiper />
      </div>

      <HomeCatSlider className="w-full" />
      {/* Shop by Category list */}
      <section className="bg-[#f5f0eb] py-8 ">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftSec  ml-[2rem] text-[#000]">
              <h2 className="text-[25px] font-bold">Shop by Category</h2>
            </div>

            <div className="rightSec w-[60%]">
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="scrollable auto tabs example"
              >
                <Tab label="Single Origin" />
                <Tab label=" Blends" />
                <Tab label=" Espresso" />
                <Tab label="  Cold Brew" />
                <Tab label=" Equipment" />
                <Tab label=" Liquor & Sweets" />
                <Tab label="Coffee Bean " />
                <Tab label="Coffee Ground" />
                <Tab label="E.S.E Pods " />
              </Tabs>
            </div>
          </div>

          <ProductSlider items={6} />
        </div>
      </section>
      {/* Ads banner */}
      <section className="py-16 bg-[#f5f0eb]  ">
        <div className="container">
          <div className="freeShipping w-[80%] m-auto  py-2 p-4 border-1 border-[#572602] flex items-center justify-between rounded-md mb-5">
            <div className="col1 flex items-center gap-4">
              <TbTruckDelivery className="text-[50px]" />
              <span className="text-[20px] font-bold uppercase ">
                FREE DELIVERY
              </span>
            </div>

            <div className="col2">
              <p className="mb-0 font-[500]  ">
                Freshly Roasted Coffee Delivered To Your Door ☕ - First Order
                Discount Available
              </p>
            </div>

            <p className="font-bold text-[20px] ">Orders Above $50 Only*</p>
          </div>

          <AdsBannerSlider items={4} />
        </div>
      </section>
      {/* New product list */}
      <section className="py-5 pt-0 bg-[#f5f0eb] ">
        <div className="container">
          <h2 className="text-[25px] font-bold">New Arrivals</h2>
          <p>Check out our latest products</p>
          <ProductSlider items={6} />
        </div>
      </section>
      {/* Coffee Stories & Insights */}
      <section className="pt-">
         <CoffeeStories/>
      </section>
      {/* Most Popular Products list */}
      <section className="py-5 pt-0 bg-[#f5f0eb] ">
        <div className="container">
          <h2 className="text-[25px] font-bold">Most Popular Products</h2>
          <p>Loved by our customers</p>
          <ProductSlider items={6} />
        </div>
      </section>

      
        
     

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default Home;
