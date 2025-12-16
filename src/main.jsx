import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' // Import Provider
import { store } from './store/store.jsx' // Import store yang kita buat
import App from './App.jsx'
// Hapus import './index.css' jika Anda ingin benar-benar bersih, atau biarkan kosong.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)