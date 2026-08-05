import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Login from './pages/Login.jsx'
import EditorPage from './pages/EditorPage.jsx'
import VisualizerPage from './pages/VisualizerPage.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/editor"
        element={
          <Layout>
            <EditorPage />
          </Layout>
        }
      />
      <Route
        path="/visualizer"
        element={
          <Layout>
            <VisualizerPage />
          </Layout>
        }
      />
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />
      <Route path="*" element={<Navigate to="/editor" replace />} />
    </Routes>
  )
}