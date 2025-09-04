export default function Button({ text, onClick, disabled }) {
  return (
    <button className="btn" onClick={onClick} disabled={disabled}>
      {text}
    </button>
  );
}
