// A Custom WorkletProcessor class that buffers raw PCM audio samples
//and sends them to the main thread in fixed-size chunks

class PCMWorkletProcessor extends AudioWorkletProcessor {
  constructor() {
    super();

    // Temporary buffer to accumulate incoming audio samples
    this.buffer = [];
    
    // Number of samples to send per message
    this.BUFFER_SIZE = 1024;
  }

  process(inputs) {
    const input = inputs[0];

    // Guard clause: no input or no channel data
    if(!input || !input[0]) return true;

    //Push samples into our accumulation buffer
    this.buffer.push(...input[0])

    if(this.buffer.length >= this.BUFFER_SIZE){

        // Extract exactly BUFFER_SIZE samples
        const chunk = new Float32Array(this.buffer.slice(0,this.BUFFER_SIZE));
        this.buffer = this.buffer.slice(this.BUFFER_SIZE);
        
        // Send the chunk to the main thread
        this.port.postMessage(chunk)
    }

    return true; // keep processor alive
  }
}

registerProcessor("pcm-worklet-processor", PCMWorkletProcessor);
