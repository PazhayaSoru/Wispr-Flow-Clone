import { floatTo16BitPCM } from "./audioUtils";

export async function startAudioCapture(onChunk) {
    
    
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true}); // capturing user's audio in the form of a MediaStream object
    const audioContext = new AudioContext({sampleRate:16000});

    await audioContext.audioWorklet.addModule(
        new URL("./audioWorkletProcessor.js",import.meta.url)
    );

    // creating a audio source node
    const source = audioContext.createMediaStreamSource(stream)

    const workletNode = new AudioWorkletNode(
        audioContext,
        "pcm-worklet-processor",
        {
           numberOfInputs: 1, // setting one upstream connection
           numberOfOutputs: 1, // exposing one output
           channelCount: 1 // mono audio 
        }
    );

    workletNode.port.onmessage = (e) => {
        const float32Data = e.data;
        const pcm16Data = floatTo16BitPCM(float32Data)
        onChunk(pcm16Data);
    };

    source.connect(workletNode);

    workletNode.connect(audioContext.destination)

    return () => {
        workletNode.disconnect();
        source.disconnect();
        audioContext.close();
        stream.getTracks().forEach((t) => t.stop());
    }
}