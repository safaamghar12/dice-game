import DiceGame from "./components/DiceGame"

function App() {
  const hide = Math.floor(Math.random() * 6) + 1;
  console.log(hide);
  return (
    <div className="App">
      <DiceGame hide={hide}/>
    </div>
  );
}

export default App;
