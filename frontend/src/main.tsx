import { StrictMode } from 'react' //strcit mode error find karne me help karta hai
import { createRoot } from 'react-dom/client'//control a particular DOMelement
import { BrowserRouter } from 'react-router' //
import App from '@/App' // .App
import './index.css' 

const root = document.getElementById('root')

if (!root) {
  throw new Error('FlowForge could not find its root element.')
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
