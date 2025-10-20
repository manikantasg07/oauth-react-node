import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GoogleOAuthProvider } from '@react-oauth/google'

const clientd  = import.meta.env.VITE_CLIENT_ID;
console.log("Google Client ID:", clientd);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={clientd}>
        <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)
