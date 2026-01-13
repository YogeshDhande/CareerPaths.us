import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <HelmetProvider>
      <ToastContainer position="top-right" autoClose={3000} />
    <App />
  </HelmetProvider>
  </BrowserRouter>,
  
)
window.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preLoader");
  if (preloader) preloader.style.display = "none";
});