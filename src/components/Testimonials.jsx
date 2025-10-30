import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

const TestimonialsData = [
  {
    id: 1,
    name: "Vanshika",
    text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit quis praesentium optio ",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Rohit",
    text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit quis praesentium optio ",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Ankit",
    text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit quis praesentium optio ",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 4,
    name: "Aman",
    text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit quis praesentium optio ",
    img: "https://picsum.photos/103/103",
  },
];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto text-center mt-10 p-5">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }} className="font-cursive text-4xl text-center text-amber-900">
          Testimonials
        </motion.h1>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}>
        <Slider {...settings}>
          {TestimonialsData.map((data) => (
            <div className="my-6">
              <div
                key={data.id}
                className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl bg-amber-900/10 relative space-y-2">
                <div className="mb-4">
                  <img src={data.img} className="rounded-full h-20 w-20  " />
                </div>
                <div className="space-y-3">
                <p className="text-gray-600 text-sm">{data.text}</p>
                <h2 className='text-xl font-cursive2 text-gray-900 font-bold'>{data.name}</h2>
                </div>
                <p className="text-amber-900/20 text-9xl font-serif absolute top-0 right-0">,,</p>
              </div>
             
            </div>
          ))}

        </Slider>
      </motion.div>
      <div></div>
    </div>
  );
};

export default Testimonials;
