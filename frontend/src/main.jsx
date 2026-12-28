import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvided.jsx'


//Import BrowserRouter here.
import {BrowserRouter } from "react-router-dom";
import ToastProvider from './context/ToastProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ToastProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
