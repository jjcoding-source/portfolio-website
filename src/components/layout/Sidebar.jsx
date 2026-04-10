import { motion } from "framer-motion";
import {
  Home,
  User,
  Code2,
  Briefcase,
  FolderOpen,
  Award,
  Mail,
} from "lucide-react";

const navItems = [
  { name: "Home", icon: Home, id: "home" },
  { name: "About", icon: User, id: "about" },
  { name: "Skills", icon: Code2, id: "skills" },
  { name: "Experience", icon: Briefcase, id: "experience" },
  { name: "Projects", icon: FolderOpen, id: "projects" },
  { name: "Certifications", icon: Award, id: "certifications" },
  { name: "Contact", icon: Mail, id: "contact" },
];

export default function Sidebar({ activeSection, onNavigate }) {
  return (
    <div className="fixed left-0 top-0 h-full w-72 bg-slate-950/80 backdrop-blur-xl border-r border-slate-800 hidden lg:flex flex-col z-50">

      {/* HEADER */}
      <div className="p-8">
        <div className="flex items-center gap-4 mb-12 group">
          
          {/* AVATAR */}
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-30 rounded-2xl group-hover:opacity-50 transition"></div>
            <div className="relative w-14 h-14 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center text-black font-bold text-xl shadow-lg">
              JJ
            </div>
          </div>

          {/* NAME */}
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Jebin Jacob
            </h1>
            <p className="text-cyan-400 text-sm font-medium">
              C#.NET Developer
            </p>
            <p className="text-xs text-slate-500">Kochi, Kerala</p>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative w-full flex items-center gap-4 px-5 py-3 rounded-2xl text-left group overflow-hidden"
              >
                {/* ACTIVE BACKGROUND */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* HOVER BACKGROUND */}
                {!isActive && (
                  <div className="absolute inset-0 bg-slate-800 opacity-0 group-hover:opacity-100 rounded-2xl transition duration-300"></div>
                )}

                {/* ICON */}
                <Icon
                  size={20}
                  className={`relative z-10 transition-all duration-300 
                    ${isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-white group-hover:scale-110"}`}
                />

                {/* TEXT */}
                <span
                  className={`relative z-10 font-medium transition 
                    ${isActive ? "text-cyan-400" : "text-slate-300 group-hover:text-white"}`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* FOOTER */}
      <div className="mt-auto p-8 border-t border-slate-800">

        {/* SOCIAL LINKS */}
        <div className="flex gap-6 text-sm">
          <a
            href="https://github.com/jjcoding-source"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-slate-400 hover:text-white transition"
          >
            GitHub
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
          </a>

          <a
            href="https://linkedin.com/in/jebin-jacob-094913193/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-slate-400 hover:text-white transition"
          >
            LinkedIn
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
          </a>
        </div>

        {/* COPYRIGHT */}
        <p className="text-xs text-slate-500 mt-8 leading-relaxed">
          © 2026 Jebin Jacob  
          <br />
          Kochi, Kerala, India
        </p>
      </div>
    </div>
  );
}