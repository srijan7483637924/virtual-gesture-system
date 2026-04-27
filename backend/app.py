from flask import Flask, Response, jsonify, request
from flask_cors import CORS
import cv2
import threading

from hand_tracker import HandTracker
from controller import mouse_controller
from chatbot import Chatbot

app = Flask(__name__)
CORS(app)

# Global variables
camera_active = False # START WITH CAMERA OFF INITIALLY
tracker = HandTracker()
bot = Chatbot()

trigger_calculator = False
trigger_keyboard = False
current_mode = "mouse"

def get_frames():
    global camera_active
    camera = None
    try:
        while True:
            if not camera_active:
                if camera is not None and camera.isOpened():
                    camera.release()
                import time
                time.sleep(0.5)
                continue
            else:
                if camera is None or not camera.isOpened():
                    camera = cv2.VideoCapture(0)
            
            success, frame = camera.read()
            if not success:
                break
            else:
                # Flip frame horizontally for selfie view
                frame = cv2.flip(frame, 1)
                
                # Process frame using MediaPipe Tracker
                frame = tracker.process_frame(frame)
                
                # Encode frame to JPEG
                ret, buffer = cv2.imencode('.jpg', frame)
                frame_bytes = buffer.tobytes()
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
    finally:
        camera.release()

@app.route('/video_feed')
def video_feed():
    return Response(get_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/api/settings', methods=['GET', 'POST'])
def handle_settings():
    if request.method == 'POST':
        data = request.json
        if 'sensitivity' in data:
            mouse_controller.sensitivity = float(data['sensitivity'])
        if 'smoothing' in data:
            mouse_controller.smoothing = float(data['smoothing'])
        if 'mouse_enabled' in data:
            mouse_controller.mouse_enabled = bool(data['mouse_enabled'])
        if 'keyboard_enabled' in data:
            mouse_controller.keyboard_enabled = bool(data['keyboard_enabled'])
        if 'camera_enabled' in data:
            global camera_active
            camera_active = bool(data['camera_enabled'])
            
        return jsonify({"status": "updated"})
    
    return jsonify({
        "sensitivity": mouse_controller.sensitivity,
        "smoothing": mouse_controller.smoothing,
        "mouse_enabled": mouse_controller.mouse_enabled,
        "keyboard_enabled": mouse_controller.keyboard_enabled,
        "camera_enabled": camera_active
    })

@app.route('/api/state', methods=['GET'])
def get_state():
    global trigger_calculator, trigger_keyboard, current_mode, camera_active
    response = {
        "calculator": trigger_calculator,
        "keyboard": trigger_keyboard,
        "mode": current_mode,
        "camera_active": camera_active
    }
    # Reset triggers after emitting them so they only fire once
    trigger_calculator = False
    trigger_keyboard = False
    return jsonify(response)

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get('message', '')
    response = bot.get_response(message)
    return jsonify({"response": response})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)
