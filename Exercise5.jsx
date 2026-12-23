//Create a child component with a button. When clicked, it should call a function from the parent 
interface ButtonProps {
  onClick: () => void;
}
function MyButton({ onClick }: ButtonProps) {
  return (
    <button onClick={onClick}>
      Click Me
    </button>
  );
}
function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <>
      <h1>Parent Component</h1>
      <MyButton onClick={handleClick} />
    </>
  );
}
export default App;