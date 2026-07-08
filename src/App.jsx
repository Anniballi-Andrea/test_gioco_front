import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MapPage from './pages/MapPage';
import GamePage from './pages/GamePage';
import { GameProvider } from './context/GameContext';



function App() {

  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MapPage />} />
          <Route path="/game" element={<GamePage />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  )
}

export default App
