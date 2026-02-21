import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router'
import Register from './components/Register/Register'

const router = createBrowserRouter([
  { path: '/', Component: Register },
  { path: '/register', Component: Register },
  {
    path: '*',
    element: (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '6rem', fontWeight: 'bold', color: '#d1d5db', margin: 0 }}>404</h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginTop: '0.5rem' }}>Page not found</p>
          <a href="/register" style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.5rem 1.5rem', backgroundColor: '#0EA5E9', color: 'white', borderRadius: '0.5rem', textDecoration: 'none' }}>
            Go to Register
          </a>
        </div>
      </div>
    )
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
