class PCMWorkletProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = [];
    this.BUFFER_SIZE = 1024;
  }

  process(inputs) {
    const input = inputs[0];
    
    if(!input || !input[0]) return true;

    this.buffer.push(...input[0])

    if(this.buffer.length >= this.BUFFER_SIZE){
        const chunk = new Float32Array(this.buffer.slice(0,this.BUFFER_SIZE));
        this.buffer = this.buffer.slice(this.BUFFER_SIZE);
        
        this.port.postMessage(chunk)
    }

    return true; // keep processor alive
  }
}

registerProcessor("pcm-worklet-processor", PCMWorkletProcessor);
