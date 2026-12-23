//Create an array of 5 products and display them using .map()
function App() {
  const products = [
    "Laptop",
    "Mobile",
    "Keyboard",
    "Mouse",
    "Monitor"
  ];
  return (
    <>
      <h1>My Products</h1>

      <ul>
        {products.map((product, index) => (
          <li key={product}>
            {index + 1}. {product}
          </li>
        ))}
      </ul>
    </>
  );
}
export default App;