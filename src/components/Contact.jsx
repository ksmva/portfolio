import { FaGithub, FaInstagram, FaTelegramPlane } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#07010E] px-8 py-28"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <div>

          <p className="uppercase tracking-[6px] text-pink-500">
            Contact Me
          </p>

          <h1 className="text-6xl font-black mt-3">
            Let's Build Something Amazing 🚀
          </h1>

          <p className="text-gray-400 mt-8 leading-8">
            Have an idea or project? Send me a message and let's create
            something beautiful together.
          </p>

          <div className="flex gap-6 mt-12">

            <a
               target="_blank" href="https://github.com/ksmva"
              className="w-14 h-14 rounded-full bg-[#141020] flex justify-center items-center text-2xl hover:bg-pink-600 duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              target="_blank"  href="https://www.instagram.com/ksmmva7?igsh=cWI4NDVjcHg5cXls&utm_source=qr"
              className="w-14 h-14 rounded-full bg-[#141020] flex justify-center items-center text-2xl hover:bg-pink-600 duration-300 hover:scale-110"
            >
              <FaInstagram />
            </a>

            <a
              target="_blank"  href="https://t.me/ksmmvam"
              className="w-14 h-14 rounded-full bg-[#141020] flex justify-center items-center text-2xl hover:bg-pink-600 duration-300 hover:scale-110"
            >
              <FaTelegramPlane />
            </a>

          </div>

        </div>

        {/* RIGHT */}

        <form className="bg-[#141020] border border-pink-500/20 rounded-[40px] p-10 shadow-[0_0_40px_rgba(255,0,128,.15)]">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-[#1c152a] rounded-xl p-4 outline-none border border-transparent focus:border-pink-500 mb-5"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-[#1c152a] rounded-xl p-4 outline-none border border-transparent focus:border-pink-500 mb-5"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full bg-[#1c152a] rounded-xl p-4 outline-none border border-transparent focus:border-pink-500 resize-none mb-6"
          ></textarea>

          <button
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-600 py-4 font-bold text-lg hover:scale-[1.02] duration-300 shadow-[0_0_30px_#ff0080]"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;