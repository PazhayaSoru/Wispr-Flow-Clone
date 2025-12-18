import '../styles/transcript.style.css'

export default function Transcript({ finalText, interimText }) {
  return (
    <div
    className='transcript'
    >
      <span className='final-text'>{finalText}</span>
      <span className='interim-text'>
        {interimText}
      </span>
    </div>
  );
}
