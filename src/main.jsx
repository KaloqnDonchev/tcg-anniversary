import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// One family, two cuts — both with Cyrillic. Only the subsets we use are loaded.
import '@fontsource/alegreya/cyrillic-400.css'
import '@fontsource/alegreya/latin-400.css'
import '@fontsource/alegreya/cyrillic-400-italic.css'
import '@fontsource/alegreya/latin-400-italic.css'
import '@fontsource/alegreya/cyrillic-700.css'
import '@fontsource/alegreya/latin-700.css'
import '@fontsource/alegreya-sc/cyrillic-500.css'
import '@fontsource/alegreya-sc/latin-500.css'
import '@fontsource/alegreya-sc/cyrillic-800.css'
import '@fontsource/alegreya-sc/latin-800.css'

import './styles/base.css'
import './styles/themes.css'

import { ProgressProvider } from './hooks/useProgress.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </BrowserRouter>
  </StrictMode>,
)
