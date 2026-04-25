import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CounterApp from './reactprojects_practice/counterapp.tsx'
import ThemeToggle from './reactprojects_practice/darkLightModeToggle.tsx'
import ControlledInput from './reactprojects_practice/formControlledInput.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   
    {/* <CounterApp /> */}
    <ControlledInput/>
      {/* <ThemeToggle /> */}==========
  </StrictMode>,
)
