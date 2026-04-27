import { useState, useEffect } from 'react';
import { Camera, Mouse, Keyboard, Power } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import VirtualKeyboard from '../components/VirtualKeyboard';

export default function Dashboard() {
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [isBackendConnected, setIsBackendConnected] = useState(true);

  useEffect(() => {
    const fetchCameraSettings = () => {
      fetch('http://127.0.0.1:5000/api/settings')
        .then(res => res.json())
        .then(data => {
          if (data.camera_enabled !== undefined) {
            setIsCameraActive(data.camera_enabled);
          }
          setIsBackendConnected(true);
        })
        .catch(() => setIsBackendConnected(false));
    };

    // Initial fetch
    fetchCameraSettings();

    // Poll to keep camera toggle state in sync if changed via Voice Command built into App.jsx
    const intervalId = setInterval(fetchCameraSettings, 2000);

    return () => clearInterval(intervalId);
  }, []);

  const handleToggleCamera = async () => {
    const newState = !isCameraActive;
    setIsCameraActive(newState);
    try {
      await fetch('http://127.0.0.1:5000/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ camera_enabled: newState })
      });
      setIsBackendConnected(true);
    } catch (err) {
      console.error("Could not reach backend", err);
      setIsBackendConnected(false);
    }
  };

  return (
    <div className="flex flex-col space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Control Dashboard
        </h2>
        
        <div className="flex items-center gap-4 bg-gray-800/60 p-2 rounded-xl backdrop-blur-md border border-gray-700/50 shadow-lg">
          <div className="flex space-x-2 items-center px-2">
            <span className="flex h-3 w-3 translate-y-0.5">
              <span className={`absolute inline-flex h-3 w-3 rounded-full opacity-75 ${isCameraActive && isBackendConnected ? 'animate-ping bg-green-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isCameraActive && isBackendConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-sm font-medium text-gray-300">
              {!isBackendConnected ? "Backend Offline" : (isCameraActive ? "System Active" : "Camera Idle")}
            </span>
          </div>
          
          <button 
            onClick={handleToggleCamera}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-md ${
              isCameraActive 
                ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30' 
                : 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
            }`}
          >
            <Power className="w-4 h-4" />
            {isCameraActive ? 'Turn Off Camera' : 'Turn On Camera'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          layout
          className="col-span-1 lg:col-span-2 bg-gray-800/40 border border-gray-700/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.4)] relative min-h-[300px] sm:min-h-[400px] flex items-center justify-center transition-all duration-500"
        >
          {isCameraActive ? (
            <img 
              src="http://127.0.0.1:5000/video_feed" 
              alt="Webcam Feed"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                document.getElementById('video-fallback').style.display = 'flex';
                setIsBackendConnected(false);
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0"></div>
          )}
          
          <div id="video-fallback" className={`flex flex-col items-center justify-center text-gray-500 z-10 ${isCameraActive ? 'hidden' : 'flex'}`}>
            <Camera className={`w-14 h-14 mb-4 ${isCameraActive ? 'opacity-50 animate-pulse' : 'opacity-20'}`} />
            <p className="text-lg font-semibold">{isCameraActive ? "Connecting to Camera..." : "Camera is Offline"}</p>
            <p className="text-sm mt-2 font-mono text-gray-400">{isCameraActive ? "Ensure Python backend is running." : "Click Turn On Camera to start tracking."}</p>
          </div>

          <AnimatePresence>
              {showKeyboard && (
                  <VirtualKeyboard onClose={() => setShowKeyboard(false)} />
              )}
          </AnimatePresence>

        </motion.div>

        <div className="col-span-1 space-y-6">
              <motion.div 
                key="actions" 
                className="space-y-6"
              >
                <div className="bg-gray-800/40 border border-gray-700/50 backdrop-blur-sm p-6 rounded-2xl shadow-xl hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-shadow">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Mouse className="w-5 h-5 text-blue-400" />
                    Active Gestures
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex justify-between items-center pb-2 border-b border-gray-700/50">
                      <span className="font-medium">Pointing</span>
                      <span className="text-blue-400 font-mono bg-blue-400/10 px-2 py-1 rounded shadow-inner">Cursor Move</span>
                    </li>
                    <li className="flex justify-between items-center pb-2 border-b border-gray-700/50">
                      <span className="font-medium">Pinch</span>
                      <span className="text-indigo-400 font-mono bg-indigo-400/10 px-2 py-1 rounded shadow-inner">Left Click</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="font-medium">Two Fingers</span>
                      <span className="text-purple-400 font-mono bg-purple-400/10 px-2 py-1 rounded shadow-inner">Left Click / Scroll</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-800/40 border border-gray-700/50 backdrop-blur-sm p-6 rounded-2xl shadow-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-shadow">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Keyboard className="w-5 h-5 text-purple-400" />
                    Quick Actions
                  </h3>
                  <button 
                    onClick={() => setShowKeyboard(true)}
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-indigo-600 hover:to-purple-600 text-white transition-all duration-300 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/25 active:scale-95 mb-3"
                  >
                    <Keyboard className="w-5 h-5" /> Quick Launch Keyboard
                  </button>
                    <p className="text-xs text-center text-gray-400">Or use "Index + Pinky" gesture</p>
                </div>
              </motion.div>
        </div>
      </div>
    </div>
  );
}
