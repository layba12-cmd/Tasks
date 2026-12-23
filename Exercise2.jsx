//Create a parent component that manages a counter and sends its value to a child component through props
import { useState } from "react";
interface DisplayProps {
  count: number;
}
function Display({ count }: DisplayProps) {
  return <h2>Current Count: {count}</h2>;
}
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Display count={count} />

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}
export default App;