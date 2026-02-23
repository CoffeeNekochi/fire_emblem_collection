import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import RosterPage from '@/pages/RosterPage'
import CharacterDetailPage from '@/pages/CharacterDetailPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<RosterPage />} />
          <Route path="/character/:id" element={<CharacterDetailPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
