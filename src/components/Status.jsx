import '../styles/status.style.css'

export default function Status({ recording, error }) {
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <p style={{ color: recording ? "#e53935" : "#555" }}>
      {recording ? "🎙 Recording…" : "Idle"}
    </p>
  );
}
