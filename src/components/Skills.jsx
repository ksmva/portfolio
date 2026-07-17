import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

const skills = [
  {
    icon: <FaHtml5 className="text-orange-500 text-5xl" />,
    title: "HTML5",
    percent: "95%",
    width: "w-[95%]",
  },
  {
    icon: <FaCss3Alt className="text-sky-500 text-5xl" />,
    title: "CSS3",
    percent: "90%",
    width: "w-[90%]",
  },
  {
    icon: <SiJavascript className="text-yellow-400 text-5xl" />,
    title: "JavaScript",
    percent: "85%",
    width: "w-[85%]",
  },
  {
    icon: <FaReact className="text-cyan-400 text-5xl" />,
    title: "React",
    percent: "88%",
    width: "w-[88%]",
  },
  {
    icon: <SiTailwindcss className="text-cyan-300 text-5xl" />,
    title: "Tailwind",
    percent: "92%",
    width: "w-[92%]",
  },
  {
    icon: <FaGithub className="text-white text-5xl" />,
    title: "Github",
    percent: "80%",
    width: "w-[80%]",
  },
  {
    icon: <FaGitAlt className="text-orange-600 text-5xl" />,
    title: "Git",
    percent: "82%",
    width: "w-[82%]",
  },
  {
    icon: <SiVite className="text-violet-400 text-5xl" />,
    title: "Vite",
    percent: "87%",
    width: "w-[87%]",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen px-8 py-28 bg-[#090312]"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-pink-500 uppercase tracking-[6px] text-center">
          My Skills
        </p>

        <h2 className="text-center text-6xl font-black mt-3 mb-16">
          What I Know
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {skills.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-[#141020] border border-pink-500/20 p-8 hover:-translate-y-5 duration-500 hover:shadow-[0_0_50px_#ff0080]"
            >
              <div className="mb-8">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-6">
                {item.title}
              </h3>

              <div className="w-full h-3 rounded-full bg-[#2c2238] overflow-hidden">

                <div
                  className={`h-full ${item.width} bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-300 rounded-full`}
                ></div>

              </div>

              <p className="text-pink-400 mt-4 text-lg font-bold">
                {item.percent}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;