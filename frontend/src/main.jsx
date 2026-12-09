import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { DataContextProvider} from './context/DataContext.jsx';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render( // change back to createRoot(document.getElementById('root')).render( if you need to
  <StrictMode>
    <HashRouter>
      <DataContextProvider>
      <App />
      </DataContextProvider>
    </HashRouter>
  </StrictMode>
)