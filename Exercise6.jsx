//Create a reusable Box component that displays whatever content is placed inside it
import type { ReactNode } from "react";
interface BoxProps {
  children: ReactNode;
}
function Box({ children }: BoxProps) {
  return (
    <div
      style={{
        border: "2px solid blue",
        padding: "20px",
        margin: "10px"
      }}
    >
      {children}
    </div>
  );
}
function App() {
  return (
    <>
      <Box>
        <h2>Hello React!</h2>
        <p>This is my first box.</p>
      </Box>

      <Box>
        <h2>Welcome</h2>
        <p>Learning React is fun.</p>
      </Box>
    </>
  );
}
export default App;