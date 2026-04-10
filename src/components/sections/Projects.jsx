import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../common/ProjectCard';
import ProjectModal from '../common/ProjectModal';
import { projectsData } from '../../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'ASP.NET Core', 'React', 'Full Stack'];

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter(
          (p) =>
            p.category === filter ||
            p.tech.some((t) => t.includes(filter))
        );

  return (
    <section
      id="projects"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text"
          >
            Featured Projects
          </motion.h2>

          {/* FILTER BUTTONS */}
          <div className="flex gap-3 mt-6 md:mt-0 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-6 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300
                ${
                  filter === cat
                    ? 'text-black'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {/* ACTIVE BACKGROUND */}
                {filter === cat && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl -z-10 shadow-lg"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}

                {/* INACTIVE STYLE */}
                {filter !== cat && (
                  <span className="absolute inset-0 bg-slate-800 rounded-2xl -z-10 group-hover:bg-slate-700 transition"></span>
                )}

                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT GRID */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-10"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="group"
              >
                {/* CARD WRAPPER FOR HOVER EFFECT */}
                <div className="relative">
                  
                  {/* GLOW */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition duration-500"></div>

                  {/* CARD */}
                  <div className="relative transform transition duration-300 group-hover:-translate-y-2 group-hover:scale-[1.02]">
                    <ProjectCard
                      project={project}
                      onClick={setSelectedProject}
                    />
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}