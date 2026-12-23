/*Create an alert component that:
Displays a message.
Has a close button.
Disappears when the close button is clicked*/

import { useState } from "react";

function App() {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <>
      <h1>Alert Practice</h1>

      {showAlert && (
        <div
          style={{
            backgroundColor: "lightblue",
            padding: "15px"
          }}
        >
          <p>Success! Your data has been saved.</p>

          <button onClick={() => setShowAlert(false)}>
            Close
          </button>
        </div>
      )}
    </>
  );
}

export default App;