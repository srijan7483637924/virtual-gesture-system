import { motion } from 'framer-motion';
import { ArrowRight, Webcam, Hand, Keyboard, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl relative z-10"
      >
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 backdrop-blur-sm shadow-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          Next-Gen AI Interface
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
          Control Your World With <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent filter drop-shadow-[0_0_25px_rgba(56,189,248,0.4)]">
            Hand Gestures & Voice
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Experience the future of human-computer interaction. Use your webcam to control your system effortlessly, paired with voice-commanded smart widgets and intelligent gesture combinations.
        </p>

        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(79,70,229,0.8)" }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all border border-white/10 relative overflow-hidden"
          >
            <span className="relative z-10">Launch Dashboard</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform relative z-10" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
          </motion.button>
        </Link>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-28 w-full relative z-10"
      >
        <FeatureCard 
          icon={<Webcam className="w-8 h-8 text-blue-400" />}
          title="Camera Vision"
          desc="Uses AI to track 21 hand landmarks in real-time."
          borderColor="hover:border-blue-500/50 hover:shadow-blue-500/20"
        />
        <FeatureCard 
          icon={<Hand className="w-8 h-8 text-indigo-400" />}
          title="Intuitive Gestures"
          desc="Pinch, swipe, and point to simulate seamless actions."
          borderColor="hover:border-indigo-500/50 hover:shadow-indigo-500/20"
        />
        <FeatureCard 
          icon={<Keyboard className="w-8 h-8 text-purple-400" />}
          title="Virtual Workspace"
          desc="HUD overlays perfectly integrated with your webcam feed."
          borderColor="hover:border-purple-500/50 hover:shadow-purple-500/20"
        />
        <FeatureCard 
          icon={<Mic className="w-8 h-8 text-cyan-400" />}
          title="Voice Control"
          desc="Say exactly what you want to summon widgets."
          borderColor="hover:border-cyan-500/50 hover:shadow-cyan-500/20"
        />
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, desc, borderColor }) {
  return (
    <div className={`bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-500 ${borderColor} shadow-2xl group`}>
      <div className="bg-white/5 p-4 rounded-2xl mb-6 shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white tracking-wide">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed font-light">{desc}</p>
    </div>
  );
}
