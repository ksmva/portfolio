import { motion } from "motion/react";


function Hero() {
  return (
   

   
   
   <motion.section  initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }} className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">

      {/* Blur Background */}

      <div className="absolute w-96 h-96 bg-pink-600 rounded-full blur-[180px] opacity-30 left-10 top-10 animate-pulse"></div>

      <div className="absolute w-80 h-80 bg-fuchsia-500 rounded-full blur-[170px] opacity-30 right-10 bottom-20 animate-pulse"></div>

      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">

        <div>

 

          <h1 className="text-6xl md:text-8xl font-black leading-tight">

            I'M

            <br />

            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              MUSLIMA
            </span>

          </h1>

          <h2 className="text-3xl mt-8 text-gray-300">
            Front-End Developer
          </h2>

          <p className="text-gray-400 mt-8 leading-8 max-w-xl">

            I create modern websites with React, Tailwind CSS and beautiful user experiences.

          </p>

          <div className="flex gap-6 mt-10">

            <button className="px-8 py-4 rounded-full bg-pink-600 hover:bg-pink-500 duration-300 shadow-[0_0_40px_#ff0080] font-bold">

              Hire Me

            </button>

            <button className="border border-pink-500 px-8 py-4 rounded-full hover:bg-pink-500 duration-300">

              My Work

            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="relative">

            <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-br from-pink-600 to-fuchsia-500 blur-2xl opacity-40 absolute"></div>

            <div className="relative w-[380px] h-[380px] rounded-full border-4 border-pink-500 backdrop-blur-xl bg-white/5 flex justify-center items-center shadow-[0_0_60px_#ff0080]">

              <span className="text-[170px]">
                👩🏻‍💻
              </span>

            </div>

          </div>

        </div>

      </div>

    </motion.section>
  );
}

export default Hero;