import { useState } from "react";

function Header() {
  const [menu, setMenu] = useState(false);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">

      <div className="backdrop-blur-2xl bg-white/5 border border-pink-500/20 rounded-full px-8 py-4 flex justify-between items-center shadow-[0_0_40px_rgba(255,0,128,.2)]">

        <h1 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-fuchsia-300 bg-clip-text text-transparent">
          MUSLIMA
        </h1>

        <nav className="hidden md:flex gap-10 font-medium">

          <a href="#about" className="hover:text-pink-400 duration-300 hover:scale-110">
            About
          </a>
          

          <a href="#skills" className="hover:text-pink-400 duration-300 hover:scale-110">
            Skills
          </a>

          <a href="#projects" className="hover:text-pink-400 duration-300 hover:scale-110">
            Projects
          </a>

          <a href="#contact" className="hover:text-pink-400 duration-300 hover:scale-110">
            Contact
          </a>

        </nav>

        <button className="hidden md:block bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 rounded-full font-bold hover:scale-110 duration-300 shadow-[0_0_30px_#ff0080]">
          Hire Me
        </button>

      </div>

    </header>
  );
}

export default Header;