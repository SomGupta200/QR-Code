import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SimpleQRGenerator from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SimpleQRGenerator />
  </StrictMode>,
)
