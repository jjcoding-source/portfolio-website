import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { certificationsData } from "../../data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl lg:text-5xl font-extrabold text-center mb-16 
          bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text"
        >
          Certifications
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {certificationsData.map((cert, index) => (
            <motion.a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer"
            >
              {/* GLOW */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 
              opacity-0 group-hover:opacity-20 blur-2xl rounded-3xl transition duration-500"></div>

              {/* CARD */}
              <div className="relative bg-white/5 backdrop-blur-xl border border-slate-700 
              rounded-3xl p-8 transition duration-300 group-hover:border-cyan-400/40 
              group-hover:shadow-xl group-hover:-translate-y-2">

                {/* ICON */}
                <div className="flex items-center justify-between mb-6">
                  <Award
                    className="text-cyan-400 group-hover:scale-110 transition"
                    size={36}
                  />
                  <ExternalLink
                    size={18}
                    className="text-slate-500 group-hover:text-cyan-400 transition"
                  />
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-semibold text-white mb-3 leading-snug group-hover:text-cyan-400 transition">
                  {cert.title}
                </h3>

                {/* ISSUER */}
                <p className="text-slate-400 text-sm mb-4">
                  {cert.issuer}
                </p>

                {/* DATE */}
                <p className="text-cyan-400 text-sm font-medium">
                  {cert.date}
                </p>

                {/* VERIFIED TAG */}
                <div className="mt-6">
                  <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    Verified Certificate
                  </span>
                </div>

              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}