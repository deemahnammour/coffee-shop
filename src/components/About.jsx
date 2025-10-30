import React from "react";
import Bg from "../assets/Bg.png";
import Lottie from "lottie-react";
import coffee from "../assets/coffeeanimation.json";
import { motion } from "framer-motion";

const bgImage = {
  backgroundImage: `url(${Bg})`,
  backgroundColor: "#270c03",
  backgroundPosition: "center",
  backgroundRepet: "n-repet",
  backgroundSize: "cover ",
  height: "100%",
  width: "100%",
};
const About = () => {
  return (
    <div id="about" className="md:py-20 py-40 " style={bgImage}>
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="font-cursive text-amber-900 text-5xl text-center"
        >
          About Us
        </motion.h1>
        <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0,scale: 0.5  }}
            whileInView={{ opacity: 1, scale:1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <Lottie
              animationData={coffee}
              className="md:w-[600px] md:h-[500px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          className="space-y-4 px-4 md:px-0" >
            <h2 className="font-cursive2 text-amber-900 mb-5  text-2xl">
              Passion for Perfect Brew
            </h2>
            <p className="font-cursive2">
              Founded in 2010, Bean Haven started as a small coffee cart in the
              heart of the city. Our founder, Jane Doe, had a vision to bring
              the finest, ethically sourced coffee to our community. What began
              as a love for the perfect cup of joe has grown into a thriving
              business, but our core values remain the same. We believe that
              great coffee is an art form. From carefully selecting the best
              beans from sustainable farms around the world to meticulously
              roasting them to perfection, every step in our process is crafted
              with love and expertise.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
