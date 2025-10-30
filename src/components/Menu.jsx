import React from "react";
import cof1 from "../assets/coffee2.png";
import cof2 from "../assets/coffee-white.png";
import { motion } from "framer-motion";

const Menu = () => {
  const MenuData = [
    {
      id: 1,
      img: cof1,
      name: "Espresso",
      descripton:
        "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
    },
    {
      id: 2,
      img: cof2,
      name: "Cappuccino",
      descripton:
        "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
    },
    {
      id: 3,
      img: cof1,
      name: "Americano",
      descripton:
        "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
    },
  ];
  return (
    <div id="menu" className="py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-4xl font-cursive font-bold text-amber-900"
          >
            Best Coffee for you{" "}
          </motion.h2>
        </div>
        <div className="card grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center">
          {MenuData.map((menu) => (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="card bg-white hover:bg-amber-900 transition-all hover:text-white relative shadow-xl rounded-2xl
            duration-high group max-w-[300px]"
            >
              <div className="h-[122px]">
                <img
                  src={menu.img}
                  alt=""
                  className="max-w-[200px] block mx-auto transform -translate-y-14 
              group-hover:scale-105 group-hover:rotate-6 duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <div className="w-full">
                  <h2 className="text-2xl font-bold">{menu.name}</h2>
                  <p className="text-sm text-gray-500 group-hover:text-white duration-high line-clamp-2">
                    {" "}
                    {menu.descripton}{" "}
                  </p>
                  <div className="flex justify-between px-6 mt-5 items-center">
                    <p className="text-lg font-semibold">3.75$</p>
                    <button className="px-3 py-2 text-white bg-amber-900 group-hover:bg-white group-hover:text-amber-900 rounded-lg">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
