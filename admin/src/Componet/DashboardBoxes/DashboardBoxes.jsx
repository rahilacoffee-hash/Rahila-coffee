import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { IoStatsChartSharp } from "react-icons/io5";
import { MdPayments } from "react-icons/md";
import { GiPowderBag } from "react-icons/gi";
import { FaClipboardCheck } from "react-icons/fa6";
import { MdSubscriptions } from "react-icons/md";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// Icons from MUI


const CoffeeStatSlider = () => {
  return (
    <div className="dashboard-boxes-slider mb-8">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
        className="pb-4"
      >
        {/* Slide 1: Total Revenue */}
        <SwiperSlide>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 text-[25px] bg-amber-100 text-amber-900 rounded-full flex items-center justify-center">
            <MdPayments />
            </div>
            <div className='info w-[70%]'>
              <p className="text-stone-500 text-sm font-medium">Total Revenue</p>
              <h3 className="text-2xl font-bold text-stone-900">$12,840</h3>
            </div>
              <IoStatsChartSharp className='text-[30px] text-[#3872fa]'/>
          </div>
        </SwiperSlide>

        {/* Slide 2: Coffee Bags Sold */}
        <SwiperSlide>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 text-[25px] bg-stone-100 text-stone-900 rounded-full flex items-center justify-center">
             <GiPowderBag />
            </div>
            <div className='info w-[70%]'>
              <p className="text-stone-500 text-sm font-medium">Bags Sold</p>
              <h3 className="text-2xl font-bold text-stone-900">1,120</h3>
            </div>
              <IoStatsChartSharp className='text-[30px] text-green-600'/>
          </div>
        </SwiperSlide>

        {/* Slide 3: Active Orders */}
        <SwiperSlide>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 text-[25px] bg-emerald-100 text-emerald-900 rounded-full flex items-center justify-center">
              <FaClipboardCheck />
            </div>
            <div className='info w-[70%]'>
              <p className="text-stone-500 text-sm font-medium">Active Orders</p>
              <h3 className="text-2xl font-bold text-stone-900">84</h3>
            </div>
              <IoStatsChartSharp className='text-[30px] text-[#7928ca]'/>
          </div>
        </SwiperSlide>

        {/* Slide 4: New Subscriptions */}
        <SwiperSlide>
          <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 text-[25px] bg-blue-100 text-blue-900 rounded-full flex items-center justify-center ">
             <MdSubscriptions />
            </div>
            <div className='info w-[70%]'>
              <p className="text-stone-500 text-sm font-medium">Subscriptions</p>
              <h3 className="text-2xl font-bold text-stone-900">312</h3>
            </div>
            <IoStatsChartSharp className='text-[30px] text-[#7928ca]'/>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default CoffeeStatSlider;