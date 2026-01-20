import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Click Me!</button>
      <button onClick={() => setCount(0)}>Reset Counter</button>
      <p>Current Number: {count}</p>
    </div>
  );
}

export default App;
