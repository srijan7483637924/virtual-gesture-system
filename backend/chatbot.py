class Chatbot:
    def __init__(self):
        # simple rule-based intents
        self.rules = {
            "hello": "Hi there! I am your Gesture Assistant. How can I help you?",
            "hi": "Hello! Need help with gestures?",
            "help": "You can control the mouse by moving your index finger. Pinch your thumb and index finger to click. You can configure sensitivity in Settings.",
            "click": "To click, bring your thumb and index finger close together until they pinch.",
            "scroll": "Currently, we're building the scrolling gesture. But normally, it's raising two fingers!",
            "keyboard": "The virtual keyboard can be triggered from the dashboard and typed on by pointing and pinching.",
            "setting": "You can adjust sensitivity and toggle modules in the Settings page."
        }

    def get_response(self, text):
        text = text.lower()
        for key in self.rules:
            if key in text:
                return self.rules[key]
        return "I'm not sure about that. Try asking about 'click', 'scroll', 'keyboard', or 'help'."
