import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { ToastWrapper } from './components';
import { useAuthStore } from './store';
import { useEffect } from 'react';

function App() {
  const { checkAuth } = useAuthStore();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  return (
    <>
      <RouterProvider router={router} />
      <ToastWrapper />
    </>
  );
}

export default App;
