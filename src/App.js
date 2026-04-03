import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Jokes, PageNotFound, WordCounter } from './components';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<WordCounter />} />
        <Route path="/joke" element={<Jokes />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
