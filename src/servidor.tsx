import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Usado só no build, para gravar o conteúdo dentro do index.html. */
export const renderizar = () => renderToString(<React.StrictMode><App /></React.StrictMode>)
