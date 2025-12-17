// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import { AuthProvider } from './context/AuthContext.tsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './index.css'

const client = new QueryClient()

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
      <AuthProvider>
          <Provider store={store}>
          <QueryClientProvider client={client}>
            <BrowserRouter>
              <App />
              <ToastContainer />
            </BrowserRouter>
          </QueryClientProvider>
        </Provider>
      </AuthProvider>
        

  // </StrictMode>,
)
