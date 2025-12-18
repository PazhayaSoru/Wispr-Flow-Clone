import { useRef, useState } from "react";
import { startAudioCapture } from "../audio/recorder";
import { createDeepgramSocket } from "../stt/deepgramSocket";

export function useRecorder() {
  
  // Used to stop microphone capture
  const stopRef = useRef(null);
  
  // Holds the active Deepgram WebSocket connection
  const socketRef = useRef(null);

  // Live (non-finalized) transcript from the ASR
  const [interimText, setInterimText] = useState("");
  
  // Finalized transcript text
  const [finalText, setFinalText] = useState("");
  
  // Indicates whether recording is currently active
  const [recording, setRecording] = useState(false);

  // Starts microphone capture and speech-to-text streaming
  const start = async () => {
    
    // The callback is triggered whenever a transcript is received
    socketRef.current = createDeepgramSocket((transcript, isFinal) => {
      if (isFinal) {

        // Append finalized transcript to the accumulated text
        setFinalText((prev) => prev + transcript + " ");
        setInterimText("");
      } else {

        // Replace last interim segment
        setInterimText((prev) =>
          prev.replace(/(\s*\S+)?$/, " " + transcript)
        );
      }
    });

    // PCM16 audio chunks are streamed to Deepgram over WebSocket
    stopRef.current = await startAudioCapture((pcm16) => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(pcm16.buffer);
      }
    });

    setRecording(true);
  };

  const stop = () => {
    stopRef.current?.();
    socketRef.current?.close();
    setRecording(false);
  };

  const clearText = () => {
  stop();                 // stop mic / ASR stream
  setFinalText("");
  setInterimText("");
};

  return { start, stop, recording, finalText ,interimText ,clearText };
}
