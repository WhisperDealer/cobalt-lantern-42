import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/barlow/400.css';
import '@fontsource/barlow/600.css';
import '@fontsource/share-tech-mono/400.css';
import './styles/base.css';
import Landing from './pages/Landing.jsx';
import Members from './pages/Members.jsx';

const router = createBrowserRouter(
  [
    { path: '/', Component: Landing },
    { path: '/members', Component: Members },
    { path: '*', Component: Landing },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
