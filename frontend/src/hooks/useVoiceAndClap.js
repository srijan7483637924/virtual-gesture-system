import { useEffect, useRef } from 'react';

export default function useVoiceAndClap({ onManualCalculatorCommand, onVirtualCalculatorCommand, onVirtualKeyboardCommand, onOpenCameraCommand, onCloseCameraCommand, onClap }) {
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // 1. Setup Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const lastResultIndex = event.results.length - 1;
        const transcript = event.results[lastResultIndex][0].transcript.toLowerCase().trim();
        
        if (transcript.includes('open manual calculator')) {
          if (onManualCalculatorCommand) onManualCalculatorCommand();
        } else if (transcript.includes('open virtual calculator') || transcript.includes('open calculator')) {
          if (onVirtualCalculatorCommand) onVirtualCalculatorCommand();
        } else if (transcript.includes('open keyboard') || transcript.includes('open virtual keyboard')) {
          if (onVirtualKeyboardCommand) onVirtualKeyboardCommand();
        } else if (transcript.includes('open camera') || transcript.includes('start camera')) {
          if (onOpenCameraCommand) onOpenCameraCommand();
        } else if (transcript.includes('close camera') || transcript.includes('stop camera')) {
          if (onCloseCameraCommand) onCloseCameraCommand();
        } else if (transcript.includes('close') && transcript.includes('keyboard')) {
           // We'll let the clap handle most closing, but we can hook this up too
        }
      };

      recognition.onerror = (e) => {
        console.error("Speech Recognition Error:", e);
      };

      recognition.onend = () => {
        // Restart to keep listening continually unless component unmounts
        try {
          recognition.start();
        } catch(e) {}
      };

      try {
        recognition.start();
        recognitionRef.current = recognition;
      } catch(e) {
        console.error("Could not start speech recognition:", e);
      }
    } else {
        console.warn("Speech Recognition API not supported in this browser.");
    }

    // 2. Setup Audio Context for Clap Detection
    let animationFrameId;
    navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      .then((stream) => {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        audioContextRef.current = audioCtx;
        
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyserRef.current = analyser;
        
        const microphone = audioCtx.createMediaStreamSource(stream);
        microphoneRef.current = microphone;
        
        microphone.connect(analyser);
        
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        
        // Cooldown for clap
        let lastClapTime = 0;

        const checkVolume = () => {
          analyser.getByteFrequencyData(dataArray);
          // Calculate average volume
          let sum = 0;
          for(let i=0; i<dataArray.length; i++) {
            sum += dataArray[i];
          }
          const averageVolume = sum / dataArray.length;
          
          // Adjust this threshold based on microphone sensitivity
          const CLAP_THRESHOLD = 120;  
          
          if (averageVolume > CLAP_THRESHOLD) {
            const now = Date.now();
            if (now - lastClapTime > 1000) { // 1 second cooldown
              lastClapTime = now;
              if (onClap) onClap();
            }
          }
          animationFrameId = requestAnimationFrame(checkVolume);
        };
        
        checkVolume();
      })
      .catch((err) => {
        console.error("Microphone access denied for clap detection:", err);
      });

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, [onManualCalculatorCommand, onVirtualCalculatorCommand, onVirtualKeyboardCommand, onClap]);
}
