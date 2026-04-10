import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="relative group h-full"
    >
      {/* GLOW */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 
      opacity-0 group-hover:opacity-20 blur-2xl rounded-3xl transition duration-500"></div>

      {/* CARD */}
      <div className="relative bg-white/5 backdrop-blur-xl border border-slate-700 
      rounded-3xl p-8 h-full flex flex-col transition duration-300 
      group-hover:border-cyan-400/40 group-hover:shadow-xl">

        {/* TITLE */}
        <h3 className="text-2xl font-semibold mb-4 text-white 
        group-hover:text-cyan-400 transition">
          {project.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-slate-400 mb-6 leading-relaxed text-[15px] line-clamp-3">
          {project.description}
        </p>

        {/* TECH STACK */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs rounded-lg bg-slate-800 text-cyan-300 
                border border-slate-700 group-hover:border-cyan-400/30 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1"></div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3 pt-6 border-t border-slate-800">

          {/* CODE BUTTON */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl 
            bg-slate-800 border border-slate-700 text-sm text-white
            hover:bg-slate-700 hover:border-cyan-400 hover:scale-105
            transition duration-300"
          >
            <ExternalLink size={16} />
            Code
          </a>

          {/* VIEW DETAILS (MAIN TRIGGER) */}
          <button
            onClick={() => onClick(project)}
            className="flex-1 flex items-center justify-center py-2.5 rounded-xl 
            bg-slate-800 border border-slate-700 text-sm text-white
            hover:bg-slate-700 hover:border-cyan-400 hover:scale-105
            transition duration-300"
          >
            View Details
          </button>
        </div>

        {/* BORDER HOVER */}
        <div className="absolute inset-0 rounded-3xl border border-transparent 
        group-hover:border-cyan-400/30 pointer-events-none transition"></div>
      </div>
    </motion.div>
  );
}