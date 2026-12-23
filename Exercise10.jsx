//Create a button that displays a message when clicked
function App() {
  const handleClick = () => {
    alert("Welcome to React!");
  };
  return (
    <>
      <h1>Event Practice</h1>
      <button onClick={handleClick}>
        Click Me
      </button>
    </>
  );
}
export default App;