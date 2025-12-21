import React from "react";

const Navbar = () => {
  return (
    <div className=" m-[-10px] p-2 flex parent-nav justify-between top-0 m-0">
      {/* Dev Button */}
      <div className="flex gap-2 justify-between align-center">
        <span className="text-purple-800 text-2xl font-bold bg-purple-900 opacity-[20] h-fit w-fit rounded-[6px] p-0.5">{`<>`}</span>
        <h2 className="text-white text-xl justify-center font-bold font-heading racking-tight ">
          DevPortfolio
        </h2>
      </div>
      {/*  */}
      <div className="section-btns text-white flex gap-7 justify-between items-center font-sarif font-bold ">
        <button className="hover:text-purple-500 mt-[-1rem] text-gray-400">
          Home
        </button>
        <button className="hover:text-purple-500 mt-[-1rem] text-gray-400">
          About
        </button>
        <button className="hover:text-purple-500 mt-[-1rem] text-gray-400">
          Skills
        </button>
        <button className="hover:text-purple-500 mt-[-1rem] text-gray-400">
          Contact
        </button>
        <button className="hover:text-purple-500 mt-[-1rem] text-gray-400">
          Projects
        </button>
        {/* Hire me */}
        <button className="bg-purple-800 p-1 h-[2.5rem] w-[5.5rem] mt-[-1rem] rounded-[20px]">
          Hire me
        </button>
      </div>
    </div>
  );
};

export default Navbar;
