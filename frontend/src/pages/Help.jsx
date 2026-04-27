import { BookOpen, MousePointer2, Settings, CircleAlert } from 'lucide-react';

export default function Help() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">How to Use Gesture Controls</h2>
        <p className="text-gray-400 text-lg">Follow these simple instructions to master hands-free navigation.</p>
      </div>

      <div className="grid gap-6">
        <InstructionCard 
          icon={<MousePointer2 className="w-6 h-6 text-blue-400" />}
          title="1. Moving the Cursor"
          desc="Raise your hand so it's visible to the camera. Point your index finger out while keeping other fingers curled. Move your hand around to control the mouse pointer on your screen."
        />
        <InstructionCard 
          icon={<CircleAlert className="w-6 h-6 text-indigo-400" />}
          title="2. Left Click (Pinch)"
          desc="To perform a left click, bring your thumb and index finger close together until they touch (pinch gesture). A green circle will appear on the video feed to confirm the click."
        />
        <InstructionCard 
          icon={<Settings className="w-6 h-6 text-purple-400" />}
          title="3. Keyboard Typing"
          desc="Open the Virtual Keyboard from the Dashboard. Use the pointing gesture to hover over a key, and use the pinch gesture to 'press' the key. Keyboard control can be disabled in Settings."
        />
        <InstructionCard 
          icon={<BookOpen className="w-6 h-6 text-green-400" />}
          title="4. Using the Chatbot"
          desc="If you need quick assistance or forget a gesture, click the message icon in the bottom right corner to ask your Gesture Assistant!"
        />
      </div>

      <div className="mt-12 p-6 bg-blue-900/20 border border-blue-500/30 rounded-2xl">
        <h3 className="text-xl font-bold text-blue-300 mb-2">Pro Tip</h3>
        <p className="text-gray-300 text-sm">
          For best results, ensure your room is well-lit and your background is relatively plain. Adjust the 'Cursor Sensitivity' and 'Smoothing' in the Settings page if the cursor feels too fast or jerky.
        </p>
      </div>
    </div>
  );
}

function InstructionCard({ icon, title, desc }) {
  return (
    <div className="bg-gray-800/40 border border-gray-700/50 backdrop-blur-sm p-6 rounded-2xl flex items-start gap-4">
      <div className="bg-gray-900 p-3 rounded-xl border border-gray-700">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-100 mb-2">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-sm">{desc}</p>
      </div>
    </div>
  );
}
