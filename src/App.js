import './App.css';
import Home from './home/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PersonPage from './home/PersonPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
     <Route path="/" element={<Home />} />
        <Route path="/person" element={<PersonPage />} />
     </Routes>
     </BrowserRouter>
    </div>
  );
}

export default App;
