import logo from './logo.svg';
import './App.css';

function App() {
  const condition = false;

  return (
    <div className="App">
      <b>le vrai du faux</b>
      {condition ? 
      (<p>Je suis le composant vrai</p>)
      :
      (<p>Je suis le composant faux</p>)
      }
    </div>
  );
}

export default App;
