import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MapPage from './pages/MapPage';
import GamePage from './pages/GamePage';



function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MapPage />} />
        <Route path="/game" element={<GamePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
