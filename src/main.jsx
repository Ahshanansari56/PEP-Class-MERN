import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import Todo from './todo'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Todo/>
  </React.StrictMode>
)

