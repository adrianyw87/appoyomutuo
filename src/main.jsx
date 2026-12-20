import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { t } from '@/lib/i18n'

document.title = t('meta.documentTitle')
const metaDesc = document.querySelector('meta[name="description"]')
if (metaDesc) metaDesc.setAttribute('content', t('meta.documentDescription'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
