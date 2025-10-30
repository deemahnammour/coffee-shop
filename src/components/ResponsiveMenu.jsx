import React from "react";

export const ResponsiveMenu = ({open, setOpen}) => {
  return (
    <div
      className={`${open ? "left-0" : "-left-[100%]"} fixed  bottom-0 top-0 x-30 flex h-screen w-[75%] flex-col
         justify-between bg-amber-950 px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all`}>
      <div>
        <nav className="mt-12">
          <ul className="flex flex-col gap-7 text-lg font-semibold text-white">
            <a href="/"><li className="cursor-poiner"> Home </li></a>
            <a href="#menu"><li className="cursor-poiner"> Menu </li></a>
            <a href="#about"><li className="cursor-poiner"> About </li></a>
            <a href="#testimonial"><li className="cursor-poiner"> Testimonial </li></a>
            <a href="contact"> <button className="bg-amber-800 hover:bg-amber-900 rounded-md text-white py-1 px-3"> Content </button> </a>
          </ul>
        </nav>
      </div>
      <div className="text-white">
        <h1>Made With ❤️ by Deemah</h1>
      </div>
    </div>
  );
};
