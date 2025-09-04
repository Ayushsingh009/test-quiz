export default function Option({ option, handleClick, selected }) {
  return (
    <button
      className={`option ${selected === option ? 'selected' : ''}`}
      onClick={() => handleClick(option)}
      dangerouslySetInnerHTML={{ __html: option }}
    />
  );
}
