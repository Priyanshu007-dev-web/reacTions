import React from "react";
import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa";
import CustomButton from "./button.jsx";

const Home = () => {
  const arrow = <FaArrowRight />
  return (
    <div className="relative box-border flex justify-between">
      <div className="parentHome relative top-18">
        <div className="lable text-purple-700 border-1 border-purple-900 rounded-2xl font-sans font-medium bg-[#11051a] w-fit p-[3px] pl-[10px] pr-[10px] m-5 ml-[0px]">
          <p>Available for Freelance Work</p>
        </div>
        <h1 className="text-7xl  text-white font-extrabold bg-transparent ml-[-250px] font-Montserrat">
          Full Stack
        </h1>
        <h1 className="text-7xl font-Montserrat font-extrabold font-sarif bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
          MERN Developer
        </h1>
        <p className="text-gray-600 text-2xl ">
          {" "}
          I build accessible, pixel-perfect, and performant web applications
          that solve real-world problems.
        </p>
      </div>

      {/* parent container of picture */}
      <div className="text-white relative justify-center m-[3rem] right-[]">
        {/* rounded circle */}
        <motion.div
          className="circle h-[25rem] w-[25rem] border border-dashed border-gray-800 border-[3px] rounded-[50%]"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
        >
          <div className=" justify-center m-3.5 circle h-[23rem] w-[23rem] border border-solid border-gray-700 border-[0.5px] rounded-[50%]"></div>
        </motion.div>
        <img
          src="happy-laughing-man.webp"
          alt=""
          className="absolute top-[30px] left-[50px] circle h-[25rem] w-[25rem] border border-solid border-gray-800 border-[3px] rounded-[50%]"
        />
        <CustomButton />
      </div>
    </div>
  );
};

export default Home;
