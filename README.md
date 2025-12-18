# Wispr Flow – Clone 

This project is a **functional clone of Wispr Flow**, focused on the core **voice-to-text** workflow rather than pixel-perfect UI replication. The application demonstrates real-time audio capture, low-latency speech-to-text streaming, and clean handling of interim and final transcripts in a cross-platform desktop environment.

The primary goal was to build a robust, understandable, and extensible dictation pipeline using modern web technologies, packaged as a desktop application using **Tauri**.
## Application Workflow

1. **User Interaction**
   - The user presses and holds the push-to-talk button.
   - Recording begins immediately on press and stops on release.

2. **Microphone Access**
   - The browser requests microphone permissions (one-time).
   - Audio is captured using the Web Audio API.

3. **Audio Processing**
   - The microphone stream is routed through an `AudioWorklet`.
   - Audio is captured as `Float32` PCM samples on the audio rendering thread.
   - Samples are forwarded to the main thread and converted to `Int16` PCM.

4. **Real-Time Audio Streaming**
   - Converted PCM16 audio frames are streamed continuously to Deepgram over a WebSocket connection.
   - Audio is sent as raw binary data for minimal overhead and latency.

5. **Speech Recognition**
   - Deepgram processes the incoming audio stream in real time.
   - The service emits:
     - **Interim transcripts** (low-latency, speculative)
     - **Final transcripts** (stable, committed)

6. **Transcript Handling**
   - Interim transcripts replace the current interim text buffer.
   - Final transcripts are appended to the committed text buffer.
   - The UI always renders: `finalText + interimText`.

7. **UI Update**
   - Final text is displayed normally.
   - Interim text is styled differently to indicate it may change.
   - Users see live corrections as speech continues.

8. **Recording Stop**
   - When the user releases push-to-talk:
     - Audio capture stops
     - The WebSocket connection is closed
     - Any remaining interim text is cleared

9. **Post-Processing**
   - The final transcript remains visible.
   - Users can copy the text to the clipboard or clear it for a new session.

