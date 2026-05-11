export default function Button({ children, text, color = "black" }) {
  return (
    <button
      onClick={() => {
        console.log(text);
      }}
      style={{ color: color }}
    >
      {text}
      {children}
    </button>
  );
}
