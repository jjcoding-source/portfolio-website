import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* HEADING */}
        <h2 className="text-4xl lg:text-5xl font-extrabold text-center mb-20 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
          Experience
        </h2>

        {/* TIMELINE */}
        <div className="relative border-l border-slate-700 pl-8 space-y-16">

          {/* EXPERIENCE 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* TIMELINE DOT */}
            <div className="absolute -left-[10px] top-2 w-5 h-5 bg-cyan-500 rounded-full border-4 border-slate-900 shadow-lg group-hover:scale-125 transition"></div>

            {/* CARD */}
            <div className="bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-xl hover:shadow-cyan-500/10 transition duration-300 hover:-translate-y-1">
              
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6">
                <div>
                  <h3 className="text-xl lg:text-2xl font-semibold text-white">
                    Software Development Intern – .NET
                  </h3>
                  <p className="text-cyan-400 font-medium">
                    Voleergo Solutions LLP
                  </p>
                </div>

                <span className="text-sm text-slate-400 mt-2 lg:mt-0">
                  2024
                </span>
              </div>

              <ul className="space-y-3 text-slate-300 list-disc pl-5">
                <li>Developed backend modules using ASP.NET Core and C#</li>
                <li>Built RESTful APIs and CRUD operations with Entity Framework Core</li>
                <li>Designed and maintained databases using SQL Server</li>
                <li>Fixed bugs and optimized performance with senior developers</li>
                <li>Used GitHub for version control and collaboration</li>
              </ul>
            </div>
          </motion.div>

          {/* EXPERIENCE 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* TIMELINE DOT */}
            <div className="absolute -left-[10px] top-2 w-5 h-5 bg-purple-500 rounded-full border-4 border-slate-900 shadow-lg group-hover:scale-125 transition"></div>

            {/* CARD */}
            <div className="bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-xl hover:shadow-purple-500/10 transition duration-300 hover:-translate-y-1">
              
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6">
                <div>
                  <h3 className="text-xl lg:text-2xl font-semibold text-white">
                    Technology Associate – Quality Assurance
                  </h3>
                  <p className="text-purple-400 font-medium">
                    Acabes International
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-slate-300 list-disc pl-5">
                <li>Performed functional, regression, and usability testing</li>
                <li>Created and executed test cases using Jira</li>
                <li>Conducted API testing with Postman</li>
                <li>Collaborated with developers and UI/UX teams for bug fixes</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}