import React from "react";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";
import Food1 from "../../assets/foods/Rose-png.png";

const Banner = () => {
  return (
    <div className="py-10 bg-background text-text">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          {/* Image section */}
          <div data-aos="slide-up" data-aos-duration="300">
            <img
              src={Food1}
              alt="food"
              className="w-full max-w-[300px] sm:max-w-[400px] mx-auto drop-shadow-xl"
            />
          </div>

          {/* Text section */}
          <div className="flex flex-col justify-center gap-6 text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Lorem ipsum dolor
            </h1>

            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-300 leading-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere ad
              ea at provident autem ex explicabo. Possimus ipsam, blanditiis
              nemo praesentium ad obcaecati.
            </p>

            {/* Icons */}
            <div className="flex justify-center sm:justify-start gap-4">
              <div className="p-4 rounded-full bg-violet-100 dark:bg-violet-500 shadow-md hover:scale-110 transition">
                <GrSecure className="text-2xl sm:text-3xl text-violet-700 dark:text-white" />
              </div>

              <div className="p-4 rounded-full bg-orange-100 dark:bg-orange-500 shadow-md hover:scale-110 transition">
                <IoFastFood className="text-2xl sm:text-3xl text-orange-700 dark:text-white" />
              </div>

              <div className="p-4 rounded-full bg-green-100 dark:bg-green-500 shadow-md hover:scale-110 transition">
                <GiFoodTruck className="text-2xl sm:text-3xl text-green-700 dark:text-white" />
              </div>
            </div>

            {/* Button */}
            <div className="flex justify-center sm:justify-start">
              <button className="bg-linear-to-r from-primary to-secondary text-white px-6 py-3 rounded-full hover:scale-105 duration-200">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
