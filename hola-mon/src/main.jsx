import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TasquesProvider from './context/TasquesProvider';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TasquesProvider>
      <App />
    </TasquesProvider>
  </StrictMode>,
)
