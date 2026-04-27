# Virtual Mouse & Keyboard System

A modern, responsive web application and python backend utility that maps real-time hand gestures and voice commands to control your computer's OS. 

Featuring a premium glassmorphism UI, a real-time smart live camera feed, a voice/clap activated Virtual Calculator, a Virtual Keyboard, and a built-in AI assistant Dashboard.

## 🚀 Features

- **Gesture Control**: Uses OpenCV and MediaPipe to detect hand gestures and PyAutoGUI to map them to mouse movements and clicks.
- **Voice & Clap Triggers**: Activate features like the Virtual Calculator and Keyboard utilizing system voice hooks.
- **AI Chatbot Assistant**: Interactive AI chatbot to guide users.
- **Modern UI Edge**: Built with React, TailwindCSS, and Framer Motion for sleek animations and a premium glassmorphic aesthetic.
- **Dashboard Configurations**: Real-time settings sync (modify smoothing, camera toggling, and gesture sensitivity on the fly).
- **Responsive Navigation**: Full mobile, notebook, and PC support.

## 🛠️ Tech Stack & Requirements

### Backend (Python)
- **Python Version**: Python 3.8+
- **Core Dependencies**:
  - `Flask` (3.0.0): Backend web server and REST API
  - `flask-cors` (4.0.0): Cross-Origin Resource Sharing
  - `opencv-python` (4.8.1.78): Video capturing and frame manipulation
  - `mediapipe` (0.10.7): State-of-the-art hand tracking models
  - `PyAutoGUI` (0.9.54): Cross-platform GUI automation (mouse/keyboard events)
  - `numpy` (1.26.2): Efficient numerical operations

### Frontend (React + Vite)
- **Node Environment**: Node.js v16+
- **Core Dependencies**:
  - `React` (19.2.4) & `React Router DOM`
  - `Vite` (8.0.4) for lightning-fast bundling
  - `TailwindCSS` (4.2.2) for utility-first styling
  - `Framer Motion` for gorgeous UI animations
  - `Lucide React` & `Heroicons` for customizable SVG icons
  - `Axios` for robust API communications

## ⚙️ Installation & Setup

1. **Clone & Setup Directory**:
   Open a terminal in the root of the project.

2. **Backend Setup**:
   ```bash
   cd backend
   python -m venv venv
   # Activate virtual environment
   # Windows: venv\Scripts\activate
   # Mac/Linux: source venv/bin/activate
   pip install -r requirements.txt
   python app.py
   ```
   *The backend will run on `http://localhost:5000`*

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   node .\node_modules\vite\bin\vite.js
   ```
   *The frontend will run on the provided localhost Vite port (typically `http://localhost:5173`).*

4. **Enjoy Seamless Control**:
   Grant browser permissions and camera access, adjust your sensitivity, and start navigating virtually!
