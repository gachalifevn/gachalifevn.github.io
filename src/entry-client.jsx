import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Bản build có HTML prerender thì hydrate, còn chạy dev (root rỗng) thì render mới.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
