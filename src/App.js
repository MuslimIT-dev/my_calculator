import { useState } from 'react';
import { Display } from './components/Display.js';
import { Button } from './components/Button.js';
import './App.css';

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
      setInput(input + value);
  };

  const handleClear = () => {
      setInput("");
  };

  const handleCalculate = () => {
    try {
        const res = eval(input);
        setInput(res.toString());
    } catch {
        setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <Display value={input}/>
      <div className="buttons">
        <Button label="1" onClick={handleClick}/>
        <Button label="2" onClick={handleClick}/>
        <Button label="3" onClick={handleClick}/>
        <Button label="+" onClick={handleClick}/>
        <Button label="4" onClick={handleClick}/>
        <Button label="5" onClick={handleClick}/>
        <Button label="6" onClick={handleClick}/>
        <Button label="-" onClick={handleClick}/>
        <Button label="7" onClick={handleClick}/>
        <Button label="8" onClick={handleClick}/>
        <Button label="9" onClick={handleClick}/>
        <Button label="*" onClick={handleClick}/>
        <Button label="C" onClick={handleClear}/>
        <Button label="0" onClick={handleClick}/>
        <Button label="=" onClick={handleCalculate}/>
        <Button label="/" onClick={handleClick}/>
      </div>
    </div>
  );
}

export default App;
