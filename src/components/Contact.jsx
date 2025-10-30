import React from 'react'
import Bg from "../assets/Bg.png";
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

const Contact = () => {
    return (
        <div id="contact" className="min-h-screen flex items-center justify-center p-6 " style={bgImage}>
            <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }} className='w-full max-w-3xl bg-amber-900/20 rounded-lg shadow-md p-8 '>
                <h1
                    className='text-amber-900 mb-6 text-3xl font-bold text-center font-cursive'>
                    Contact us
                </h1>
                <p className='text-center text-lg text-gray-600 font-cursive mb-8'>
                    We would love to hear from you! Fill out the form below and we’ll get back to you as soon as possible.
                </p>
                <form className='space-y-6'>
                    <div>
                        <label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
                        <input type='text' id='name' name='name' placeholder='Your Name' 
                        className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900' />
                    </div>
                    <div>
                        <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
                        <input type='email' id='name' name='email' placeholder='Your Email' 
                        className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900' />
                    </div>
                    <div>
                        <label htmlFor='message' className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
                        <textarea id='message' name='message' placeholder='Your Message' rows="5"
                        className='w-full px-4 py-2 border  rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-amber-900' />
                    </div>
                    <button className='w-full px-4 py-2 rounded-lg bg-amber-900 text-white font-semibold shadow-md hover:bg-amber-950
                    transition duration-300'>Send Message</button>
                </form>
                <div className='mt-10 text-center'>
                        <p className='text-gray-600'>Or reach us directly:</p>
                        <p className='font-semibold'>+1 (123) 456-7890</p>
                        <p className='font-bold'>info@coffeewebsite.com</p>
                    </div>

            </motion.div>

        </div>
    )
}

export default Contact
