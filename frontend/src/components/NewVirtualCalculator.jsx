import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function NewVirtualCalculator({ onClose }) {
  const [input, setInput] = useState('');

  const handleButton = (val) => {
    if (val === 'C') {
      setInput('');
    } else if (val === '=') {
      try {
        setInput(eval(input).toString());
      } catch (e) {
        setInput('Error');
      }
    } else {
      setInput((prev) => prev + val);
    }
  };

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    'C', '0', '=', '+'
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 50 }}
      className="fixed z-[100] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 bg-black/40 backdrop-blur-3xl border border-cyan-500/50 rounded-[2.5rem] shadow-[0_0_50px_rgba(6,182,212,0.4)] overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-cyan-500/20 to-transparent pointer-events-none rounded-t-[2.5rem]"></div>
      
      <div className="p-5 flex justify-between items-center relative z-10 border-b border-cyan-500/30">
        <h3 className="text-sm font-bold text-cyan-400 tracking-widest uppercase">Virtual Calculator</h3>
        <button onClick={onClose} className="p-2 rounded-full bg-cyan-900/30 hover:bg-cyan-500 hover:text-white transition-colors text-cyan-300">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-7 relative z-10">
        <div className="bg-cyan-950/40 rounded-3xl p-5 mb-8 text-right overflow-hidden shadow-inner border border-cyan-500/20 backdrop-blur-md">
          <span className="text-5xl font-bold bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent tracking-widest">{input || '0'}</span>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, i) => (
            <motion.button
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.05 }}
              key={i}
              onClick={() => handleButton(btn)}
              className={`h-16 w-14 mx-auto rounded-full text-2xl font-black shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all flex items-center justify-center ${
                ['/', '*', '-', '+', '='].includes(btn) 
                  ? 'bg-gradient-to-br from-cyan-400 to-blue-600 text-black border-2 border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                  : btn === 'C' 
                    ? 'bg-gradient-to-br from-rose-400 to-red-600 text-white border-2 border-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.4)]'
                    : 'bg-cyan-950/50 hover:bg-cyan-800/60 text-cyan-100 border border-cyan-500/30 backdrop-blur-sm'
              }`}
            >
              {btn}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
