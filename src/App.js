import { useState } from 'react';
import { Display } from './components/Display.js';
import { Button } from './components/Button.js';
import './App.css';

function App() {
  const [input, setInput] = useState("");

  return (
    <div className="calculator">
      <Display value={input}/>
      <div className="buttons">
        <Button label="1" onClick={}/>
      </div>
    </div>
  );
}

export default App;
