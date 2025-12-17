import '../styles/controls.style.css'

export default function Controls({ start, stop, recording, onCopy, onClear }) {
  return (
    <div className="controls">
      <button
        className={`ptt-button ${recording ? "recording" : ""}`}
        onMouseDown={start}
        onMouseUp={stop}
        onMouseLeave={stop}
      >
        {recording ? "Listening…" : "Hold to Talk"}
      </button>

      <button
        className="secondary-button"
        onClick={onCopy}
        disabled={recording}
      >
        Copy
      </button>

      <button
        className="secondary-button"
        onClick={onClear}
        disabled={recording}
      >
        Clear
      </button>
    </div>
  );
}
