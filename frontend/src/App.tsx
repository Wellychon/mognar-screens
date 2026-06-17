import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProjectList } from './pages/ProjectList'
import { ProjectCreate } from './pages/ProjectCreate'
import { ProjectDetails } from './pages/ProjectDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/projetos" replace />} />
        <Route path="/login" element={<Navigate to="/projetos" replace />} />
        <Route path="/dashboard" element={<Navigate to="/projetos" replace />} />
        <Route path="/projetos" element={<ProjectList />} />
        <Route path="/projetos/novo" element={<ProjectCreate />} />
        <Route path="/projetos/:id/etapa/1" element={<ProjectDetails />} />
        <Route path="/projetos/:id/*" element={<ProjectDetails />} />
        <Route path="*" element={<Navigate to="/projetos" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
