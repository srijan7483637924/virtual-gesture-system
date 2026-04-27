import pyautogui

# Disable PyAutoGUI fail-safe to prevent it from crashing if mouse hits bounds easily.
pyautogui.FAILSAFE = False

class Controller:
    def __init__(self):
        # Initial config
        self.screen_width, self.screen_height = pyautogui.size()
        self.sensitivity = 1.0
        self.mouse_enabled = True
        self.keyboard_enabled = True
        self.smoothing = 0.2  # Filter factor for smooth movement

        self.prev_x = 0
        self.prev_y = 0

    def move_mouse(self, target_x, target_y):
        if not self.mouse_enabled:
            return

        # Simple moving average / interpolation for smoothing
        smooth_x = self.prev_x + (target_x - self.prev_x) * self.smoothing
        smooth_y = self.prev_y + (target_y - self.prev_y) * self.smoothing

        x = max(0, min(self.screen_width, smooth_x))
        y = max(0, min(self.screen_height, smooth_y))
        
        pyautogui.moveTo(x, y)
        self.prev_x = x
        self.prev_y = y

    def click(self, button='left'):
        if not self.mouse_enabled:
            return
        pyautogui.click(button=button)

    def scroll(self, amount):
        if not self.mouse_enabled:
            return
        pyautogui.scroll(amount)

    def type_key(self, key):
        if not self.keyboard_enabled:
            return
        pyautogui.press(key)

# Singleton controller
mouse_controller = Controller()
