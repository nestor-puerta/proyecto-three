import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

const root = createRoot(document.getElementById('root'));

root.render(

  <React.StrictMode>
    <BrowserRouter basename="/proyecto-three/">
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
