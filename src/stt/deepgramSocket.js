import { DEEPGRAM_STT_URL } from "../config/deepgram";


export function createDeepgramSocket(onTranscript) {
    const api_key = import.meta.env.VITE_DEEPGRAM_API_KEY;

    // instantiating a web socket for communicating with Deepgram
    const socket = new WebSocket(
        DEEPGRAM_STT_URL,
        ["token",api_key]
    );


    socket.onopen = () => {
        console.log("connected to Deepgram");
    };

    socket.onmessage = (e) => {
        const data = JSON.parse(e.data);

    const alt = data.channel?.alternatives?.[0];
    if(!alt) return;

    const transcript =alt.transcript;
    if(! transcript) return;

    onTranscript(transcript,data.is_final);
};

socket.onerror = (err) => {
    console.error("Deepgram error: ",err);
};

socket.onclose = () => {
    console.log("Deepgram closed");
}


return socket;

}
