import { useRef, useState } from "react";
import { startAudioCapture } from "../audio/recorder";
import { createDeepgramSocket } from "../stt/deepgramSocket";

export function useRecorder() {
  const stopRef = useRef(null);
  const socketRef = useRef(null);

  const [interimText, setInterimText] = useState("");
  const [finalText, setFinalText] = useState("");
  const [recording, setRecording] = useState(false);

  const start = async () => {
    socketRef.current = createDeepgramSocket((transcript, isFinal) => {
      if (isFinal) {
        setFinalText((prev) => prev + transcript + " ");
        setInterimText("");
      } else {
        // replace last interim segment
        setInterimText((prev) =>
          prev.replace(/(\s*\S+)?$/, " " + transcript)
        );
      }
    });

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

  return { start, stop, recording, finalText ,interimText };
}
