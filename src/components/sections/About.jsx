import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">
        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl lg:text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text"
        >
          About Me
        </motion.h2>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              I'm a{" "}
              <span className="text-white font-semibold">C#.NET Developer</span>{" "}
              based in Kochi, Kerala, passionate about building scalable and
              efficient web applications. I enjoy turning ideas into real-world
              solutions using modern technologies.
            </p>

            <p>
              I have hands-on experience in{" "}
              <span className="text-cyan-400">
                ASP.NET Core, Web APIs, and SQL Server
              </span>
              , and I've developed backend systems while collaborating in real
              development environments during my internships.
            </p>

            <p>
              On the frontend, I’m skilled in{" "}
              <span className="text-green-400">
                React.js, Tailwind CSS, and responsive UI design
              </span>
              , with state management using{" "}
              <span className="text-yellow-400">Redux</span>. I also understand
              component architecture, hooks, and building interactive
              single-page applications.
            </p>

            <p>
              I also bring experience in{" "}
              <span className="text-purple-400">Quality Assurance</span>, which
              helps me write cleaner, more reliable code and think from both
              developer and tester perspectives.
            </p>

            <p>
              Additionally, I am familiar with{" "}
              <span className="text-pink-400">Git version control</span>,
              deployment using <span className="text-orange-400">Docker</span>,
              and cloud platforms like{" "}
              <span className="text-blue-400">Azure</span>, which allows me to
              build end-to-end solutions.
            </p>

            {/* HIGHLIGHTS */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                "Problem Solving",
                "Clean Code",
                "API Development",
                "Team Collaboration",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white/5 border border-slate-700 rounded-xl px-4 py-3 text-sm 
                  hover:border-cyan-400 hover:text-white transition"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* EDUCATION CARD */}
            <div className="bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-xl">
              <h3 className="text-cyan-400 text-xl font-semibold mb-6">
                🎓 Education
              </h3>

              <div className="space-y-6">
                <div>
                  <p className="font-semibold text-white">
                    B.Tech in Computer Science & Engineering
                  </p>
                  <p className="text-slate-400 text-sm">
                    Muthoot Institute of Technology and Science • 2019 – 2023
                  </p>
                  <p className="text-cyan-400 text-sm mt-1">CGPA: 6.61</p>
                </div>

                <div>
                  <p className="font-semibold text-white">
                    CBSE 12th – Computer Science
                  </p>
                  <p className="text-slate-400 text-sm">
                    NSS Higher Secondary School • 2018 – 2019
                  </p>
                  <p className="text-cyan-400 text-sm mt-1">CGPA: 8.82</p>
                </div>
              </div>
            </div>

            {/* STATS CARD */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Projects", value: "5+" },
                { label: "Technologies", value: "10+" },
                { label: "Internships", value: "2" },
                { label: "Learning Mindset", value: "∞" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-slate-700 rounded-2xl p-6 text-center 
                  hover:scale-105 transition"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* WHY HIRE ME */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-semibold text-center text-white mb-10">
            Why Hire Me?
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Full-Stack Mindset",
                desc: "Understand both frontend and backend for complete solutions",
              },
              {
                title: "QA Experience",
                desc: "Build reliable and bug-free applications",
              },
              {
                title: "Fast Learner",
                desc: "Quickly adapt to new technologies and environments",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/5 border border-slate-700 rounded-2xl p-6 
                hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 
                transition duration-300"
              >
                <h4 className="text-lg font-semibold text-cyan-400 mb-3">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}