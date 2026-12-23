//Create a component that displays your name,age and profession 
function App() {
    const name="LAIBA";
    const age= 22;
    const profession="Student";
    return (
        <>
        <h1>Hello, P{name}!</h1>
        <p>Age: {age}</p>
        <p>Profession: {profession} </p>
        </>
    );   
}
export default App;