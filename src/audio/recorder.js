import { floatTo16BitPCM } from "./audioUtils";

// Starts capturing microphone audio, processes it via an AudioWorklet,
// converts it to PCM16, and streams chunks through the onChunk callback
export async function startAudioCapture(onChunk) {
    
    
    // Create an AudioContext with a fixed sample rate of 16kHz.
    const audioContext = new AudioContext({sampleRate:16000});

    // Capture user's audio in the form of a MediaStream
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true}); 
    await audioContext.audioWorklet.addModule(
        new URL("./audioWorkletProcessor.js",import.meta.url)
    );

    // Create a audio source node
    const source = audioContext.createMediaStreamSource(stream)

    const workletNode = new AudioWorkletNode(
        audioContext,
        "pcm-worklet-processor",
        {
           numberOfInputs: 1, // Set one upstream connection
           numberOfOutputs: 1, // Set one downstream output
           channelCount: 1 // For mono audio 
        }
    );

    workletNode.port.onmessage = (e) => {
        const float32Data = e.data;
        // Convert Float32 PCM samples to 16-bit PCM format
        const pcm16Data = floatTo16BitPCM(float32Data)
        onChunk(pcm16Data);
    };

    // Connect the microphone source to the AudioWorklet.
    source.connect(workletNode);

    // Connect the worklet to the destination to keep the audio graph alive.
    workletNode.connect(audioContext.destination)

    // Return a cleanup function to stop audio capture and release resources.
    return () => {
        workletNode.disconnect();
        source.disconnect();
        audioContext.close();
        stream.getTracks().forEach((t) => t.stop());
    }
}