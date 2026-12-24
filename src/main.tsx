import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const raiz = document.getElementById('root')!
const site = <React.StrictMode><App /></React.StrictMode>

// Publicado, o HTML já chega pronto (vite.config.ts); no modo de edição, chega vazio.
if (raiz.firstElementChild) hydrateRoot(raiz, site)
else createRoot(raiz).render(site)
