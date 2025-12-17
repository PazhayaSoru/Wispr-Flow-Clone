import { useRecorder } from "../hooks/useRecorder";
import Controls from "../ui/components/Controls";
import Transcript from "../ui/components/Transcript";
import Status from "../ui/components/Status";
import './App.css'

function App() {
  const {
    start,
    stop,
    recording,
    finalText,
    interimText,
    error,
    clearText
  } = useRecorder();

  const copyText = async () => {
    await navigator.clipboard.writeText(finalText);
  };

  return (
    <div className="app-container">
      <h2>Wispr Flow – Clone</h2>

      <Controls
        start={start}
        stop={stop}
        recording={recording}
        onCopy={copyText}
        onClear={clearText}
      />

      <Transcript finalText={finalText} interimText={interimText} />

      <Status recording={recording} error={error} />
    </div>
  );
}

export default App;
