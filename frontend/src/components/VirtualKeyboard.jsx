import { useState } from 'react';
import { Delete, Space, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VirtualKeyboard({ onClose }) {
  const [text, setText] = useState("");

  const keys = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/']
  ];

  const handleKeyPress = (key) => {
    setText((prev) => prev + key);
  };

  const handleDelete = () => {
    setText((prev) => prev.slice(0, -1));
  };

  const handleSpace = () => {
    setText((prev) => prev + " ");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-auto"
    >
      <div className="relative border-2 border-orange-500/40 rounded-xl p-4 backdrop-blur-md bg-orange-950/30 shadow-[0_0_50px_rgba(249,115,22,0.3)] flex flex-col gap-2 min-w-[500px]">
        {/* Output text overlay above keyboard (optional but helpful) */}
        {text && (
            <div className="absolute -top-12 left-0 right-0 text-center text-orange-300 text-2xl font-black tracking-widest drop-shadow-md bg-orange-950/80 border border-orange-500/30 rounded backdrop-blur-md px-4 py-1 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                {text}
            </div>
        )}
        
        {/* Close Button top right */}
        <button 
          onClick={onClose} 
          className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-lg cursor-pointer z-50"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {keys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-2">
            {row.map((key) => (
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(249,115,22,0.4)" }}
                whileTap={{ scale: 0.9 }}
                key={key}
                onClick={() => handleKeyPress(key)}
                className="w-12 h-12 text-orange-50 border border-orange-500/40 rounded flex items-center justify-center text-lg font-bold bg-orange-500/10 hover:bg-orange-500/20 transition-all cursor-pointer pointer-events-auto shadow-[0_0_10px_rgba(249,115,22,0.1)]"
              >
                {key}
              </motion.button>
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-2 mt-1">
           <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(249,115,22,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSpace}
            className="flex-1 h-12 bg-orange-500/10 border border-orange-500/40 text-orange-50 rounded flex items-center justify-center transition-all cursor-pointer shadow-[0_0_10px_rgba(249,115,22,0.1)] ml-12 font-medium"
          >
            Space
          </motion.button>
           <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(239,68,68,0.4)" }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            className="w-16 h-12 bg-orange-500/10 border border-orange-500/40 text-rose-300 rounded flex items-center justify-center transition-all cursor-pointer shadow-[0_0_10px_rgba(249,115,22,0.1)] mr-4"
          >
            <Delete className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
