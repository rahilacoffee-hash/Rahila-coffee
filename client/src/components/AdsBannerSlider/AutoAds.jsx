import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay,  } from "swiper/modules";
import 'swiper/css/navigation';
import image6 from "../../assets/image7.png"

const NavSwiper = () => {
  return (
    <div className="w-full py-6 bg-gray-100">
      <div className="max-w-[100%] mx-auto relative">
        <Swiper
          slidesPerView={12}
          navigation={true}
          modules={[Navigation, Autoplay, ]}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 5 },
            640: { slidesPerView: 6 },
            960: { slidesPerView: 9 },
            1024: { slidesPerView: 18 },
          }}
          autoplay={{
            delay: 200,
            disableOnInteraction: true,
          }}
          className="!px-2"
        >
          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743002502/icv-ng/po22vuv9ppjlsbuwdh3r.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1764154789/icv-ng/avuyzvz7ufhz6zorqkks.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004259/icv-ng/aqjf1n3ftveucdv8f1jx.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004288/icv-ng/sivetsbua3rczrbq8wwg.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>


          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1760953503/icv-ng/jq5gyi9ft9zmbdi5milp.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004312/icv-ng/zwwy1s5i3v1yfrxzibqx.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004448/icv-ng/ewtxn0j8n1r5uxckokct.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004485/icv-ng/wiirt6dlk9jtw7shavc9.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743004512/icv-ng/yawuyzjtyjjpgvhzbaws.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1764155842/icv-ng/ffpsnadzongh4b80f0tu.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762350514/icv-ng/roxswxgglmzhabhwwsxd.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1764155996/icv-ng/gfjjo7gnbxm7msbvoteq.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1764155714/icv-ng/xtqq84mz3vs6rthajr21.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743005010/icv-ng/a3bo4ikzokslq1wsveiu.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762345450/icv-ng/th4qmiyriynhniwfsggv.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762343893/icv-ng/ti7zx8kl5jfcyc0feplv.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762350040/icv-ng/mz2r056dgzmrpifiht9k.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762343044/icv-ng/nz4qswukp2banz5doxci.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src={image6}
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1762339688/icv-ng/dzyojwtptohrjo4gtq5s.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1752496477/icv-ng/agkeyaip3lhf2oy6khvq.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1743005499/icv-ng/j3hzfmicwlo4dr8q4rjt.svg"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="http://res.cloudinary.com/dwwsz3kss/image/upload/v1753267988/icv-ng/pwb6z4mgdepc43hbpuew.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white h-[60px] rounded-xl w-[90px] overflow-hidden shadow hover:shadow-lg transition">
              <img
                src="https://res.cloudinary.com/dwwsz3kss/image/upload/v1764155204/icv-ng/p2dxreydqqrjw2tftsbd.png"
                className=" object-cover"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default NavSwiper;
