import { RouterProvider } from 'react-router';
import { Toaster } from 'react-hot-toast';
import { router } from './app.routes.jsx';

function App() {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 2000,
          style: {
            fontFamily: 'var(--font-sans, Geist, sans-serif)',
            fontSize: '13px',
            fontWeight: '500',
            borderRadius: '20px',
            padding: '11px 18px',
            background: 'var(--bg-surface, #fff)',
            color: 'var(--text-primary, #0f0e0d)',
            border: '1px solid var(--border, #e2ddd6)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.12)',
          },
          error: {
            style: {
              background: '#ce3030',
              color: '#fff',
              border: 'none',
            },
            iconTheme: { primary: '#fff', secondary: '#dc2626' },
          },
          success: {
            style: {
              background: 'var(--bg-surface, #fff)',
              color: 'var(--text-primary, #0f0e0d)',
            },
            iconTheme: { primary: '#16a34a', secondary: '#fff' },
          },
          loading: {
            style: {
              background: 'var(--bg-surface, #fff)',
              color: 'var(--text-primary, #0f0e0d)',
            },
          },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
}

export default App;