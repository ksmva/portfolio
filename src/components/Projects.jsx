const projects = [
  {
    title: "Dogs Market",
    desc: "React + Tailwind CSS",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800",
  },
  {
    title: "E-Commerce",
    desc: "Fake Store API",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
  },
  {
    title: "Portfolio",
    desc: "Modern UI Design",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
  },
  {
    title: "Weather App",
    desc: "OpenWeather API",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#05010D] px-8 py-28"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-center uppercase tracking-[6px] text-pink-500">
          My Work
        </p>

        <h1 className="text-center text-6xl font-black mt-3 mb-16">
          Latest Projects
        </h1>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[35px] border border-pink-500/20 bg-[#141020] shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[380px] w-full object-cover duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05010D] via-[#05010db6] to-transparent opacity-90"></div>

              <div className="absolute bottom-0 p-8">

                <span className="text-pink-400 font-semibold">
                  {item.desc}
                </span>

                <h2 className="text-4xl font-black mt-2">
                  {item.title}
                </h2>

                <div className="mt-6 flex gap-4">

                  <button className="rounded-full bg-pink-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-pink-500">
                    Live Demo
                  </button>

                  <button className="rounded-full border border-pink-500 px-6 py-3 font-semibold transition hover:bg-pink-500">
                    Github
                  </button>

                </div>

              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute -left-20 top-20 h-60 w-60 rounded-full bg-pink-500/20 blur-[100px]"></div>
                <div className="absolute -right-20 bottom-20 h-60 w-60 rounded-full bg-fuchsia-500/20 blur-[100px]"></div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;