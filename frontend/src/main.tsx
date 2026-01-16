import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Login';
import { ResetProvider } from './ResetContext';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </ResetProvider>
  </StrictMode>,
)
