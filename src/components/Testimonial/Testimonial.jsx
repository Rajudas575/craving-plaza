import React from "react";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const testimonialData = [
  {
    id: 1,
    name: "Saumya",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://res.cloudinary.com/ds4zgf8p4/image/upload/q_auto/f_auto/v1765357170/samples/smile.jpg",
  },
  {
    id: 2,
    name: "Saumya",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://res.cloudinary.com/ds4zgf8p4/image/upload/q_auto/f_auto/v1765357158/samples/people/smiling-man.jpg",
  },
  {
    id: 3,
    name: "Saumya",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    img: "https://res.cloudinary.com/ds4zgf8p4/image/upload/q_auto/f_auto/v1765357159/samples/bike.jpg",
  },
];

const Testimonial = () => {
  return (
    <div className="py-10">
      <div className="container">
        {/* Header */}
        <div
          data-aos="fade-up"
          data-aos-duration="300"
          className="text-center mb-20 max-w-[400px] mx-auto">
          {/* <p className="text-sm bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
            Our Testimonial
          </p> */}
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
            Testimonial
          </h1>
          <p className="text-sm text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum
            dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          data-aos="zoom-in"
          data-aos-duration="300"
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 2000 }}
          pagination={{ clickable: true }}
          loop={true}
          className="max-w-[600px] mx-auto bg-amber-100 dark:bg-gray-800 shadow-lg rounded-xl">
          {testimonialData.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="my-6 text-center space-y-4">
                <img
                  src={item.img}
                  alt=""
                  className="w-20 h-20 rounded-full mx-auto"
                />
                <p className="text-gray-600 text-sm">{item.text}</p>
                <h1 className="text-gray-500 text-xl font-bold pb-3">
                  {item.name}
                </h1>
                <p className="text-black/20 text-8xl font-serif absolute top-0 right-21">
                  ,,
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
