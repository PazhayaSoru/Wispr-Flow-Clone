// Converts a Float32Array (Web Audio PCM samples in range -1.0 to 1.0)
// into a 16-bit PCM Int16Array suitable for audio streaming / encoding
export function floatTo16BitPCM(float32Array) {
    // Create a new Int16Array with the same length as the input
    const pcm16 = new Int16Array(float32Array.length);
    for(let i = 0;i<float32Array.length;i++){
        // Clamp the float sample to the valid range [-1.0, 1.0]
        pcm16[i] = Math.max(-1,Math.min(1,float32Array[i])) * 32767; // 32767 = 0x7fff
    }

    return pcm16;
}