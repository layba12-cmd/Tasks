/*Display whether a student passed or failed based on marks
Rules:
Marks 50 or above = Passed
Marks below 50 = Failed*/
function App() {
  const marks = 75;
  return (
    <>
      <h1>Student Result</h1>
      <p>Marks: {marks}</p>
      {marks >= 50 ? (
        <h2>Passed!</h2>
      ) : (
        <h2>Failed!</h2>
      )}
    </>
  );
}
export default App;
