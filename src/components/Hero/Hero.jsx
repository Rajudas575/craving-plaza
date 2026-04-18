import React, { useState } from "react";
import BGLight from "../../assets/website/bgImg.png";
import BGDark from "../../assets/website/dark-banner.png";
import Food1 from "../../assets/foods/Chicken-biryani.png";
import Food2 from "../../assets/foods/pizza-removebg.png";
import Food3 from "../../assets/foods/Chicken-Fries.png";

const ImageList = [
  {
    id: 1,
    img: Food1,
  },
  {
    id: 2,
    img: Food2,
  },
  {
    id: 3,
    img: Food3,
  },
];

const isDark = localStorage.getItem("theme") === "dark";

// const bgImage = {
//   backgroundImage: `url(${isDark ? BGDark : BGLight})`,
//   backgroundPosition: "center",
//   backgroundSize: "cover",
//   backgroundRepeat: "no-repeat",
// };

const Hero = ({ dark }) => {
  const [imageId, setImageId] = useState(Food1);
  const bgImage = {
    backgroundImage: `url(${dark ? BGDark : BGLight})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  return (
    <>
      <div
        style={bgImage}
        className="min-h-[550px] sm:min-h-[600px] bg-gray-100 dark duration-200 flex justify-center items-center">
        <div className="container pb-8 sm:pb:0">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* text content section */}
            <div
              data-aos="zoom-out"
              data-aos-duration="400"
              data-aos-once="true"
              className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                Welcome to the Craving Plaza
              </h1>
              <p className="text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Nesciunt temporibus reprehenderit quia vel officia animi
                molestiae assumenda laborum ratione at!
              </p>
              <div>
                <button
                  className="bg-linear-to-r from-primary to-secondary
             text-white px-4 py-2 rounded-full hover:scale-105 duration-200">
                  Order Now
                </button>
              </div>
            </div>
            {/* imaage content section */}
            <div className="order-1 sm:order-2 min-h-[450px] sm:min-h-[450px] flex justify-center items-center relative">
              {/* main image section */}
              <div className="flex justify-center items-center h-[300px] sm:h-[450px] overflow-hidden">
                <div
                  data-aos="zoom-in"
                  data-aos-duration="400"
                  data-aos-once="true">
                  <img
                    src={imageId}
                    alt=""
                    className="w-[200px] sm:w-[350px] mx-auto animate-spin animate-spin [animation-duration:25s]"
                  />
                </div>
              </div>
              {/* image list section */}
              <div className="flex lg:flex-col lg:top-1 lg:translate-y-3 lg:py-2 justify-center gap-8 absolute bottom-[0px] lg:right-10 bg-white/20 rounded-full">
                {ImageList.map((item) => (
                  <img
                    data-aos="zoom-in"
                    data-aos-duration="400"
                    data-aos-once="true"
                    key={item.id}
                    src={item.img}
                    className="max-w-[80px] h-[80px] object-contain inline-block hover:scale-105 duration-200"
                    onClick={() => {
                      setImageId(
                        item.id === 1 ? Food1 : item.id === 2 ? Food2 : Food3,
                      );
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
