import { HashRouter, Routes, Route } from 'react-router-dom'
import { Board } from './pages/Board'
import { Settings } from './pages/Settings'

function App() {
  return (
    <HashRouter>
      <main className="min-h-screen bg-amber-50">
        <Routes>
          <Route path="/" element={<Board />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Board />} />
        </Routes>
      </main>
    </HashRouter>
  )
}

export default App
