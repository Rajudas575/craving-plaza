import React from "react";
import imgBiriyani from "../../assets/foods/Chicken-biryani.png";
import imgPizza from "../../assets/foods/pizza-removebg.png";
import imgVegthali from "../../assets/foods/vegthali.png";
import imgShawarmaRole from "../../assets/foods/Shawarma-role.png";

const servicesData = [
  {
    id: 1,
    img: imgBiriyani,
    name: "Biriyani",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, perferendis!",
  },
  {
    id: 2,
    img: imgPizza,
    name: "Pizza",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, perferendis!",
  },
  {
    id: 3,
    img: imgVegthali,
    name: "Veg Thali",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, perferendis!",
  },
];

const Services = () => {
  return (
    <>
      <div className="py-10">
        <div className="container">
          {/* header section */}
          <div className="text-center mb-20 max-w-[400px] mx-auto">
            <p className="text-sm bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
              Our Services
            </p>
            <h1 className="text-3xl font-bold">Services</h1>
            <p className="text-sm text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
              non autem nesciunt reiciendis ea sequi quisquam quo ipsum expedita
              deserunt?
            </p>
          </div>
          {/* card section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center">
            {servicesData.map((item) => (
              <div
                data-aos="zoom-in"
                data-aos-duration="300"
                key={item.id}
                className="max-w-[300px] group rounded-2xl bg-background text-text hover:bg-primary hover:text-white duration-300 shadow-xl">
                <div className="h-[100px]">
                  <img
                    className="max-w-[180px] object-cover mx-auto block transform -translate-y-14 group-hover:scale-105 group-hover:rotate-6 duration-300"
                    src={item.img}
                  />
                </div>
                <div className="p-4 text-center">
                  <h1 className="text-xl font-bold">{item.name}</h1>
                  <p className="text-gray-500 dark:text-gray-300 group-hover:text-white duration-300 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
