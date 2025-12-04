import logo from './logo.svg';
import "./App.css";
import Componente1 from './components/Componente1';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Componente1 
        Nombre = "Yuliana"
        ApellidoP = "Meza"
        ApellidoM = "Guzman"
        />
      </header>
    </div>
  );
}

export default App;