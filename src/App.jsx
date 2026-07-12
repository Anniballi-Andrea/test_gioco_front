import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MapPage from './pages/MapPage';
import GamePage from './pages/GamePage';
import { GameProvider } from './context/GameContext';
import Layout from './layout/Layout';



function App() {

  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path='/' element={<MapPage />} />
            <Route path="/game" element={<GamePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GameProvider>
  )
}

export default App
