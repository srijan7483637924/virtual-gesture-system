import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Chatbot from './components/Chatbot';
import VirtualCalculator from './components/VirtualCalculator';
import NewVirtualCalculator from './components/NewVirtualCalculator';
import VirtualKeyboard from './components/VirtualKeyboard';
import useVoiceAndClap from './hooks/useVoiceAndClap';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [isManualCalculatorOpen, setIsManualCalculatorOpen] = useState(false);
  const [isVirtualCalculatorOpen, setIsVirtualCalculatorOpen] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState("mouse");

  const updateCameraState = async (state) => {
    try {
      await fetch('http://127.0.0.1:5000/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ camera_enabled: state })
      });
    } catch(err) {
      console.error("Camera voice control failed", err);
    }
  };

  useVoiceAndClap({
    onManualCalculatorCommand: () => setIsManualCalculatorOpen(true),
    onVirtualCalculatorCommand: () => setIsVirtualCalculatorOpen(true),
    onVirtualKeyboardCommand: () => setIsKeyboardOpen(true),
    onOpenCameraCommand: () => updateCameraState(true),
    onCloseCameraCommand: () => updateCameraState(false),
    onClap: () => {
      setIsManualCalculatorOpen(false);
      setIsVirtualCalculatorOpen(false);
      setIsKeyboardOpen(false);
    }
  });

  // Poll backend for gesture events
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://127.0.0.1:5000/api/state')
        .then(res => res.json())
        .then(data => {
          if (data.calculator) setIsVirtualCalculatorOpen(true);
          if (data.keyboard) setIsKeyboardOpen(true);
          if (data.mode) setCurrentMode(data.mode);
        })
        .catch(() => {});
    },     1000); // Check every second

    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white relative flex flex-col font-sans overflow-x-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <Navbar />
        
        {/* Helper Mode Display */}
        <div className="absolute top-24 right-4 bg-gray-800/80 border border-gray-700/50 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-gray-300 shadow-lg z-50 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Mode: <span className="uppercase text-white tracking-widest">{currentMode}</span>
        </div>

        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl z-10 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>

        <Chatbot />

        <AnimatePresence>
          {isManualCalculatorOpen && <VirtualCalculator onClose={() => setIsManualCalculatorOpen(false)} />}
          {isVirtualCalculatorOpen && <NewVirtualCalculator onClose={() => setIsVirtualCalculatorOpen(false)} />}
          {isKeyboardOpen && <VirtualKeyboard onClose={() => setIsKeyboardOpen(false)} />}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
