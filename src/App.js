import './App.css';
import News from './components/News';
import { useState } from 'react';

function App() {
  const [category,setCategory] = useState("general");
  return (
    <div className="App">
      <h1>My Application</h1>
      <button onClick={() => setCategory("general")}>General</button>
      <button onClick={() => setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")}>Sports</button>
      <News category={category} />
    </div>
  );
}

export default App;
