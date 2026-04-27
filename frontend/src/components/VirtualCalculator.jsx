import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Delete } from 'lucide-react';

export default function VirtualCalculator({ onClose }) {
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
    } else if (val === 'DEL') {
      setInput((prev) => prev.slice(0, -1));
    } else {
      setInput((prev) => prev + val);
    }
  };

  const buttons = [
    'C', 'DEL', '%', '/',
    '7', '8', '9', '*',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '='
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="fixed z-[100] bottom-10 right-10 w-80 bg-white/5 backdrop-blur-3xl border border-white/20 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden ring-1 ring-white/10"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent pointer-events-none"></div>
      
      <div className="p-5 flex justify-between items-center relative z-10 border-b border-white/10 pb-4">
        <h3 className="text-sm font-bold bg-gradient-to-r from-blue-200 to-indigo-200 bg-clip-text text-transparent tracking-widest pl-2">CALCULATOR</h3>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-300">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 relative z-10">
        <div className="bg-black/20 rounded-2xl p-5 mb-6 text-right overflow-hidden shadow-inner border border-white/5">
          <span className="text-4xl font-light text-white tracking-wider flex items-center justify-end min-h-[40px]">
            {input || <span className="text-white/30">0</span>}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, i) => (
            <motion.button
              whileTap={{ scale: 0.9 }}
              key={i}
              onClick={() => handleButton(btn)}
              className={`h-14 rounded-2xl text-xl font-medium transition-all cursor-pointer backdrop-blur-md shadow-sm border border-white/10 ${
                btn === '=' ? 'col-span-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold' :
                ['/', '*', '-', '+', '%'].includes(btn) 
                  ? 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 font-bold' 
                  : btn === 'C' || btn === 'DEL'
                    ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold'
                    : 'bg-white/5 hover:bg-white/15 text-white'
              }`}
            >
              {btn === 'DEL' ? <Delete className="w-5 h-5 mx-auto" /> : btn}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
