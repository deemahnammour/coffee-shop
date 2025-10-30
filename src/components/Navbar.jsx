import React, { useState } from "react";
import Logo from "../assets/Logonav.png";
import {Menu, X} from "lucide-react"
import { ResponsiveMenu } from "./ResponsiveMenu";

const Navbar = () => {
    const [open, setOpen]= useState(false)
  return (
    <div className="w-full top-0 px-4 md:px-0 fixed z-50 bg-amber-950">
      <div className="text-white max-w-7xl mx-auto flex justify-between items-center py-2">

        <div className="flex items-center ">
          <img src={Logo} alt="logo" className="w-10 h-10 mr-1" />
          <h1 className="text-white text-2xl font-cursive"> coffee cafe </h1>
        </div>

        <nav className="md:flex hidden items-center gap-7">

          <ul className="flex gap-7 items-center text-xl font-semibold text-white">
            <a href="/"><li className="cursor-poiner"> Home </li></a>
            <a href="#menu"><li className="cursor-poiner"> Menu </li></a>
            <a href="#about"><li className="cursor-poiner"> About </li></a>
            <a href="#testimonial"><li className="cursor-poiner"> Testimonial </li></a>
          </ul>

         <a href="contact"> <button className="bg-amber-800 hover:bg-amber-900 rounded-md text-white py-1 px-3"> Content </button> </a> 
        </nav>

        {
            open? <X onClick={()=>setOpen(false)} className="text-white w-7 md:hidden cursor-poiner" />
                :<Menu onClick={()=>setOpen(true)} className="text-white w-7 md:hidden cursor-poiner"/>
        }
        
      </div>
      <ResponsiveMenu  open={open} setOpen={setOpen} />
    </div>
  );
};

export default Navbar;
