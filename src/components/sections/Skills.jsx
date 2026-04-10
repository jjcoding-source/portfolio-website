import { motion } from "framer-motion";

export default function Skills() {
  const skills = {
    frontend: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    backend: ["C#", "ASP.NET Core", "Web API", "LINQ", "Entity Framework Core"],
    database: ["SQL Server"],
    tools: ["Visual Studio", "GitHub", "Postman", "Swagger", "Jira", "Katalon"],
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6 },
    }),
  };

  return (
    <section
      id="skills"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <h2 className="text-4xl lg:text-5xl font-extrabold text-center mb-20 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
          Skills & Technologies
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD COMPONENT */}
          {[
            { title: "Frontend", data: skills.frontend, color: "cyan" },
            { title: "Backend", data: skills.backend, color: "blue" },
            { title: "Database", data: skills.database, color: "emerald" },
            { title: "Tools", data: skills.tools, color: "purple" },
          ].map((section, i) => (
            <motion.div
              key={section.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative group"
            >
              {/* GLOW BACKGROUND */}
              <div className={`absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition duration-500
                bg-gradient-to-r from-${section.color}-500 to-${section.color}-400`}
              ></div>

              {/* CARD */}
              <div className="relative bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 shadow-xl 
                              hover:-translate-y-2 transition duration-300">

                {/* TITLE */}
                <h3 className={`text-xl font-semibold mb-6 text-${section.color}-400`}>
                  {section.title}
                </h3>

                {/* SKILLS */}
                <div className="flex flex-wrap gap-3">
                  {section.data.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm rounded-xl bg-slate-800 text-slate-300 
                      border border-slate-700
                      hover:border-cyan-400 hover:text-white hover:bg-slate-700
                      transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CONCEPTS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-cyan-400 mb-6 text-lg font-medium">
            Key Concepts
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "OOP",
              "REST APIs",
              "MVC Architecture",
              "Authentication & Authorization",
            ].map((concept) => (
              <span
                key={concept}
                className="px-6 py-2 rounded-full text-sm border border-slate-600 text-slate-300
                hover:border-cyan-400 hover:text-white hover:shadow-lg hover:shadow-cyan-500/10
                transition duration-300"
              >
                {concept}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}