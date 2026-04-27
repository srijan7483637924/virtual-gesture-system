import cv2
import mediapipe as mp
import math
from controller import mouse_controller

mp_hands = mp.solutions.hands
mp_draw = mp.solutions.drawing_utils

class HandTracker:
    def __init__(self):
        self.hands = mp_hands.Hands(
            min_detection_confidence=0.7, 
            min_tracking_confidence=0.7,
            max_num_hands=1
        )
        self.click_cooldown = 0
        self.scroll_cooldown = 0

    def process_frame(self, frame):
        # Convert BGR to RGB
        img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = self.hands.process(img_rgb)

        if results.multi_hand_landmarks:
            for hand_landmarks in results.multi_hand_landmarks:
                mp_draw.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)
                self.detect_gestures(hand_landmarks, frame)
        
        # Decrement cooldowns
        if self.click_cooldown > 0:
            self.click_cooldown -= 1
        if self.scroll_cooldown > 0:
            self.scroll_cooldown -= 1

        return frame

    def detect_gestures(self, hand_landmarks, frame):
        import numpy as np
        h, w, _ = frame.shape
        lmList = []
        for id, lm in enumerate(hand_landmarks.landmark):
            cx, cy = int(lm.x * w), int(lm.y * h)
            lmList.append((id, cx, cy))

        if len(lmList) > 0:
            # Index Finger tip
            x1, y1 = lmList[8][1], lmList[8][2]
            # Thumb tip
            x2, y2 = lmList[4][1], lmList[4][2]
            # Middle finger tip
            x3, y3 = lmList[12][1], lmList[12][2]

            # Frame Reduction tracking box
            frame_r = 100 
            cv2.rectangle(frame, (frame_r, frame_r), (w - frame_r, h - frame_r), (255, 0, 255), 2)
            
            import app  # lazy import
            
            # 1. Mouse Movement (Index Finger)
            mapped_x = np.interp(x1, (frame_r, w - frame_r), (0, mouse_controller.screen_width))
            mapped_y = np.interp(y1, (frame_r, h - frame_r), (0, mouse_controller.screen_height))
            
            if app.current_mode == "mouse":
                mouse_controller.move_mouse(mapped_x, mapped_y)
                
            elif app.current_mode == "scroll":
                # Scroll based on vertical position inside the box
                scroll_amount = 0
                if y1 < h / 2 - 20: 
                    scroll_amount = 25  # Scroll up
                elif y1 > h / 2 + 20:
                    scroll_amount = -25 # Scroll down
                if scroll_amount != 0:
                    mouse_controller.scroll(scroll_amount)
                # Visual indication of scroll mode active
                cv2.circle(frame, (x1, y1), 15, (255, 255, 0), cv2.FILLED)

            # 2. Left Click (Pinch: Thumb and Index Finger close)
            # Distance between thumb and index
            dist_click = math.hypot(x2 - x1, y2 - y1)
            
            if dist_click < 40 and self.click_cooldown == 0:
                mouse_controller.click(button='left')
                self.click_cooldown = 15 # frames of cooldown
                # Visual feedback
                cv2.circle(frame, (x1, y1), 15, (0, 255, 0), cv2.FILLED)

            # 3. Two fingers close together (Index and Middle finger) -> Left Click
            dist_right_click = math.hypot(x3 - x1, y3 - y1)
            if dist_right_click < 40 and self.click_cooldown == 0:
                mouse_controller.click(button='left')
                self.click_cooldown = 15
                cv2.circle(frame, (x3, y3), 15, (0, 0, 255), cv2.FILLED) 
                
            # --- New Gesture Combinations ---
            # Finger states
            thumb_up = lmList[4][1] > lmList[3][1] if lmList[17][1] > lmList[5][1] else lmList[4][1] < lmList[3][1] # Depends on hand
            index_up = lmList[8][2] < lmList[6][2]
            middle_up = lmList[12][2] < lmList[10][2]
            ring_up = lmList[16][2] < lmList[14][2]
            pinky_up = lmList[20][2] < lmList[18][2]
            
            # Gesture: Pinky AND Thumb up only -> Open Calculator
            if pinky_up and thumb_up and not index_up and not middle_up and not ring_up:
                if self.click_cooldown == 0:
                    app.trigger_calculator = True
                    self.click_cooldown = 40 # Longer cooldown to prevent spamming
                    
            # Gesture: Index AND Pinky up only (rock on) -> Open Keyboard
            elif index_up and pinky_up and not middle_up and not ring_up and not thumb_up:
                if self.click_cooldown == 0:
                    app.trigger_keyboard = True
                    self.click_cooldown = 40
            
            # Gesture: All 5 fingers up -> Mouse mode
            elif thumb_up and index_up and middle_up and ring_up and pinky_up:
                if self.click_cooldown == 0:
                    app.current_mode = "mouse"
                    self.click_cooldown = 20
            
            # Gesture: 3 fingers up (Index, Middle, Ring) -> Scroll Mode
            elif index_up and middle_up and ring_up and not pinky_up and not thumb_up:
                 if self.click_cooldown == 0:
                    app.current_mode = "scroll"
                    self.click_cooldown = 20
