import { FaReact, FaJs, FaCss3Alt, FaHtml5 } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-8 py-24"
    >
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}

        <div className="relative">

          <div className="absolute w-80 h-80 bg-pink-600 blur-[160px] opacity-30 rounded-full"></div>

          <div className="relative bg-white/5 backdrop-blur-xl border border-pink-500/20 rounded-[40px] p-10 shadow-[0_0_40px_rgba(255,0,128,.3)]">

            <h2 className="text-5xl font-black mb-6">
              About <span className="text-pink-500">Me</span>
            </h2>

            <p className="text-gray-300 leading-8 text-lg">
              I love creating modern, responsive and beautiful websites using
              React, JavaScript and Tailwind CSS. I enjoy building smooth user
              interfaces with creative animations and clean code.
            </p>

            <button className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:scale-110 duration-300 shadow-[0_0_40px_#ff0080] font-bold">
              Download CV
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-[#15111f] rounded-3xl p-8 hover:-translate-y-3 duration-500 hover:shadow-[0_0_40px_#ff0080]">
            <FaReact className="text-6xl text-cyan-400 mb-4" />
            <h3 className="text-2xl font-bold">React</h3>
          </div>

          <div className="bg-[#15111f] rounded-3xl p-8 hover:-translate-y-3 duration-500 hover:shadow-[0_0_40px_#ff0080]">
            <FaJs className="text-6xl text-yellow-400 mb-4" />
            <h3 className="text-2xl font-bold">JavaScript</h3>
          </div>

          <div className="bg-[#15111f] rounded-3xl p-8 hover:-translate-y-3 duration-500 hover:shadow-[0_0_40px_#ff0080]">
            <SiTailwindcss className="text-6xl text-cyan-300 mb-4" />
            <h3 className="text-2xl font-bold">Tailwind CSS</h3>
          </div>

          <div className="bg-[#15111f] rounded-3xl p-8 hover:-translate-y-3 duration-500 hover:shadow-[0_0_40px_#ff0080]">
            <FaHtml5 className="text-6xl text-orange-500 mb-4" />
            <h3 className="text-2xl font-bold">HTML & CSS</h3>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;