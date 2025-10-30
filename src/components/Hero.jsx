import React from "react"
import coffee from "../assets/coffee2.png"
import bean1 from "../assets/bean1.png"
import bean2 from "../assets/bean2.png"
import  {motion}  from "framer-motion"



const Hero = () => {
  return (
    <div className='from-slate-100 to-amber-950 bg-gradient-to-r mt-14'>
        <div className='max-w-7xl mx-auto grid md:grid-cols-2 place-items-center h-[700px] md:h-[650px]
         relative pt-10 md:pt-0  '>
            <div className='space-y-5 px-4 md:px-0'>
                <motion.h3
                  initial={{opacity:0 , x:-100}}
                  whileInView={{opacity:1, x:0}}
                  transition={{duration:1, delay:0.2}}
                 className='text-amber-900 font-cursive font-semibold text-lg'>Welcome to Coffee Cafe</motion.h3>
                <motion.h1
                initial={{opacity:0 , x:-50}}
                whileInView={{opacity:1, x:0}}
                transition={{duration:1, delay:0.4}}
                 className='text-black font-bold text-4xl md:text-6xl  font-cursive2'>Experience Artisanal <span className='text-amber-900'>Coffee</span> at Brew Haven</motion.h1>
                <motion.p
                initial={{opacity:0 , x:-60}}
                  whileInView={{opacity:1, x:0}}
                  transition={{duration:1.2, delay:0.6}}
                >Indulge in our carefully crafted brews, made from ethically sourced beans and brewed to perfection.</motion.p>
                <motion.div
                initial={{opacity:0 , x:-70}}
                  whileInView={{opacity:1, x:0}}
                  transition={{duration:1.4, delay:0.8}}
                 className='flex gap-2'>
                  <a href='#menu'> <button className='text-white rounded bg-amber-900 hover:bg-amber-950 px-3 py-2'> View Menu </button> </a> 
                  <a href='#menu'><button className=' border border-amber-900 bg-transparent rounded text-amber-900 hover:bg-amber-900 hover:text-white px-2 py-2'> Our Story </button></a>  
                </motion.div>
            </div>
            <div className="relative">
              <motion.img
               initial={{opacity:0 ,scale:0.5}}
            whileInView={{opacity:1, scale:1}}
            transition={{duration:1.5, delay:0.5}}
               src={coffee} alt="coffee" className='w-[500px] h-[500px] ' />
            </div>
            <motion.img
            initial={{opacity:0 , x:400, scale:0.7}}
            whileInView={{opacity:1, x:0, scale:1,rotate:45}}
            transition={{duration:1.3, delay:0.8}}
             src={bean2} alt="" className="w-20 absolute hidden md:block bottom-20 left-36 x-10 rotate-45 "/>
            <motion.img
            initial={{opacity:0 , x:600, y:200, scale:0.7}}
            whileInView={{opacity:1, x:0, y:0 , scale:1}}
            transition={{duration:1.5, delay:0.8}}src={bean1} alt="" className="w-20 absolute hidden md:block top-14 left-0 "/>
            <motion.img
            initial={{opacity:0 , x:-100, y:100, scale:0.7}}
            whileInView={{opacity:1, x:0, y:0 , scale:1, rotate:45}}
            transition={{duration:1.5, delay:0.8}}
             src={bean2} alt="" className="w-20 absolute hidden md:block top-0 right-0 x-10 rotate-45"/>
         </div>
    </div>
  )
}

export default Hero