import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import CartProvider from './features/cart/context/CartProvider'
import WishlistProvider from './features/wishlist/context/WishlistProvider'
import ErrorBoundary from './components/common/ErrorBoundary'
import ToastProvider from './context/toast/ToastProvider'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>

      <CartProvider>

        <WishlistProvider>

          <ErrorBoundary>
    <ToastProvider>
        <App />
    </ToastProvider>
</ErrorBoundary>

        </WishlistProvider>

      </CartProvider>

    </BrowserRouter>

  </StrictMode>,
)