import { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings as SettingsIcon, Save, RefreshCw, Undo2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Settings() {
  const [config, setConfig] = useState({
    sensitivity: 1.0,
    smoothing: 0.5,
    mouse_enabled: true,
    keyboard_enabled: true,
    voice_enabled: true,
    dark_mode: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/api/settings');
      setConfig(prev => ({ ...prev, ...res.data }));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.post('http://127.0.0.1:5000/api/settings', config);
      setTimeout(() => setLoading(false), 500);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setConfig({
      sensitivity: 1.0,
      smoothing: 0.5,
      mouse_enabled: true,
      keyboard_enabled: true,
      voice_enabled: true,
      dark_mode: true
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto bg-gray-800/40 border border-gray-700/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-2xl"
    >
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-700/50">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
            <SettingsIcon className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">System Preferences</h2>
        </div>
        <button 
          onClick={handleReset}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors py-2 px-4 rounded-xl hover:bg-gray-700/50"
        >
          <Undo2 className="w-4 h-4" /> Reset Defaults
        </button>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/50 shadow-inner">
              <label className="flex justify-between text-sm font-medium text-gray-300 mb-4">
                <span>Cursor Sensitivity</span>
                <span className="text-blue-400 font-mono bg-blue-400/10 px-2 py-0.5 rounded">{config.sensitivity}x</span>
              </label>
              <input 
                type="range" 
                min="0.1" max="3" step="0.1" 
                value={config.sensitivity}
                onChange={(e) => setConfig({...config, sensitivity: parseFloat(e.target.value)})}
                className="w-full accent-blue-500"
              />
              <p className="text-xs text-gray-500 mt-2">Adjust how fast the mouse moves relative to your hand.</p>
            </div>

            <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/50 shadow-inner">
              <label className="flex justify-between text-sm font-medium text-gray-300 mb-4">
                <span>Movement Smoothing</span>
                <span className="text-purple-400 font-mono bg-purple-400/10 px-2 py-0.5 rounded">{config.smoothing}</span>
              </label>
              <input 
                type="range" 
                min="0.1" max="1" step="0.1" 
                value={config.smoothing}
                onChange={(e) => setConfig({...config, smoothing: parseFloat(e.target.value)})}
                className="w-full accent-purple-500"
              />
              <p className="text-xs text-gray-500 mt-2">Lower values mean smoother but slower response.</p>
            </div>
          </div>

          <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/50 shadow-inner space-y-6 flex flex-col justify-center">
            
            <ToggleOption 
              title="Enable Mouse Control" 
              desc="Allow hand gestures to move OS cursor." 
              checked={config.mouse_enabled} 
              onChange={(v) => setConfig({...config, mouse_enabled: v})} 
            />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

            <ToggleOption 
              title="Enable Keyboard Gestures" 
              desc="Allow specific gestures to open keyboards." 
              checked={config.keyboard_enabled} 
              onChange={(v) => setConfig({...config, keyboard_enabled: v})} 
              color="purple"
            />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

            <ToggleOption 
              title="Enable Voice Commands" 
              desc="Allow microphone to listen for keywords." 
              checked={config.voice_enabled} 
              onChange={(v) => setConfig({...config, voice_enabled: v})} 
              color="cyan"
            />
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

            <ToggleOption 
              title="Dark Mode UI" 
              desc="Switch interface to sleek dark theme." 
              checked={config.dark_mode} 
              onChange={(v) => setConfig({...config, dark_mode: v})} 
              color="gray"
            />

          </div>
        </div>

        <div className="pt-6 border-t border-gray-700/50">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-blue-500/25"
          >
            {loading ? <RefreshCw className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
            {loading ? 'Applying Changes...' : 'Save Configuration'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function ToggleOption({ title, desc, checked, onChange, color = "blue" }) {
  const colorMap = {
    blue: "peer-checked:bg-blue-500",
    purple: "peer-checked:bg-purple-500",
    cyan: "peer-checked:bg-cyan-500",
    gray: "peer-checked:bg-gray-400 text-gray-900"
  };

  return (
    <div className="flex items-center justify-between group">
      <div>
        <h4 className="font-semibold text-gray-200 group-hover:text-white transition-colors">{title}</h4>
        <p className="text-xs text-gray-500 mt-1">{desc}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <div className={`w-12 h-6 bg-gray-700 rounded-full peer peer-focus:outline-none ${colorMap[color]} peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all shadow-inner`}></div>
      </label>
    </div>
  );
}
