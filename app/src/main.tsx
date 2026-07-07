import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { InstUISettingsProvider } from '@instructure/emotion'
import './index.css'
import App from './App.tsx'
import { appTheme } from './theme/appTheme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InstUISettingsProvider theme={appTheme}>
      <App />
    </InstUISettingsProvider>
  </StrictMode>,
)
