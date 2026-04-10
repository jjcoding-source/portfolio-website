import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 lg:px-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-extrabold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text"
        >
          Get In Touch
        </motion.h2>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg text-slate-400 mb-16 max-w-2xl mx-auto"
        >
          I'm currently open to new opportunities and collaborations.
          Feel free to reach out — I’d love to connect.
        </motion.p>

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative group max-w-xl mx-auto"
        >
          {/* GLOW */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition duration-500"></div>

          <div className="relative bg-white/5 backdrop-blur-xl border border-slate-700 rounded-3xl p-10 shadow-xl">

            {/* CONTACT INFO */}
            <div className="space-y-8 text-left">

              {[
                {
                  icon: Mail,
                  label: "EMAIL",
                  value: "jebinjacob62@gmail.com",
                  link: "mailto:jebinjacob62@gmail.com",
                },
                {
                  icon: Phone,
                  label: "PHONE",
                  value: "+91 93834 45125",
                  link: "tel:+919383445125",
                },
                {
                  icon: MapPin,
                  label: "LOCATION",
                  value: "Kochi, Kerala, India",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-5"
                  >
                    <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 
                      hover:border-cyan-400 transition">
                      <Icon className="text-cyan-400" size={22} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 tracking-wide">
                        {item.label}
                      </p>

                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-lg text-white hover:text-cyan-400 transition"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-lg text-white">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* SOCIAL ICONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="flex justify-center gap-6 mt-12"
            >
              <a
                href="https://github.com/jjcoding-source"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-800 border border-slate-700 
                hover:bg-slate-700 hover:border-cyan-400 
                hover:scale-110 transition duration-300"
              >
                <FaGithub size={22} className="text-white" />
              </a>

              <a
                href="https://linkedin.com/in/jebin-jacob-094913193/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-800 border border-slate-700 
                hover:bg-slate-700 hover:border-cyan-400 
                hover:scale-110 transition duration-300"
              >
                <FaLinkedin size={22} className="text-white" />
              </a>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}