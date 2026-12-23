/*Create a reusable button that accepts:
Button text
Button color
Click event*/

interface ButtonProps {
  text: string;
  color: string;
  onClick: () => void;
}

function MyButton({
  text,
  color,
  onClick
}: ButtonProps) {
  return (
    <button
      style={{ backgroundColor: color, color: "white" }}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

function App() {
  return (
    <>
      <MyButton
        text="Save"
        color="green"
        onClick={() => alert("Saved!")}
      />

      <MyButton
        text="Delete"
        color="red"
        onClick={() => alert("Deleted!")}
      />
    </>
  );
}

export default App;