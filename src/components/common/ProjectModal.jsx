import { X, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* MODAL */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="relative bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl 
        max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 border border-slate-700 
          hover:bg-slate-700 hover:scale-110 transition"
        >
          <X size={20} />
        </button>

        <div className="p-8 lg:p-10">

          {/* TITLE */}
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            {project.title}
          </h2>

          {/* TECH */}
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tech?.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-sm rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* DESCRIPTION */}
          <p className="text-slate-300 leading-relaxed mb-8">
            {project.description}
          </p>

          {/* FEATURES (SAFE CHECK) */}
          {project.features && project.features.length > 0 && (
            <div className="mb-10">
              <h3 className="text-lg font-semibold text-white mb-4">
                Key Features
              </h3>

              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <span className="w-2 h-2 mt-2 bg-cyan-400 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4">

            {/* GITHUB */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 rounded-2xl font-semibold text-white 
              bg-gradient-to-r from-cyan-500 to-blue-500
              hover:from-cyan-400 hover:to-blue-400
              flex items-center justify-center gap-2
              hover:scale-105 transition duration-300 shadow-lg"
            >
              <ExternalLink size={18} />
              View Code
            </a>

            {/* LIVE */}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-2xl font-semibold text-cyan-400 border border-cyan-400 
                hover:bg-cyan-500/10 hover:scale-105 transition duration-300 text-center"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}