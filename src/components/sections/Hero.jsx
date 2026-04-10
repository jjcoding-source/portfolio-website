import { motion } from 'framer-motion';
import profileImage from '../../assets/Indian male passport headshot.png';

export default function Hero({ onNavigate }) {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/JebinJacob_Resume.pdf";
    link.download = "Jebin_Jacob_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex items-center px-6 lg:px-16 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 text-lg mb-3 tracking-wide">
            Hello, I'm
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Jebin Jacob
          </h1>

          <p className="text-xl text-slate-300 mb-6">
             C#.NET Developer
          </p>

          <p className="text-slate-400 max-w-lg text-lg leading-relaxed mb-10">
            Passionate about building scalable web applications using C#, ASP.NET Core, and SQL Server. Focused on learning, improving, and contributing to real-world projects.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">

            {/* Download Resume */}
            <button
              onClick={handleDownloadResume}
              className="group relative px-8 py-4 rounded-2xl font-semibold text-white 
              bg-gradient-to-r from-cyan-500 to-blue-500
              hover:from-cyan-400 hover:to-blue-400
              transition-all duration-300 shadow-lg hover:shadow-cyan-500/30
              hover:scale-105 active:scale-95"
            >
              <span className="flex items-center gap-2">
                📄 Download Resume
              </span>
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/jjcoding-source"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl font-semibold text-white 
              bg-slate-800 border border-slate-700
              hover:bg-slate-700 hover:border-slate-500
              transition-all duration-300
              hover:scale-105 active:scale-95 shadow-md"
            >
              View GitHub
            </a>

            {/* Projects */}
            <button
              onClick={() => onNavigate('projects')}
              className="px-8 py-4 rounded-2xl font-medium text-cyan-400 
              border border-cyan-500/50
              hover:bg-cyan-500/10 hover:border-cyan-400
              transition-all duration-300
              hover:scale-105 active:scale-95"
            >
              Explore Projects →
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative group">
            
            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-500 blur-2xl opacity-20 group-hover:opacity-40 transition duration-500"></div>

            {/* Image Card */}
            <div className="relative w-80 lg:w-96 aspect-square rounded-3xl overflow-hidden border border-slate-700 backdrop-blur-xl bg-white/5 shadow-2xl group-hover:scale-105 transition duration-500">
              <img
                src={profileImage}
                alt="Jebin Jacob"
                className="w-full h-100 object-cover"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}