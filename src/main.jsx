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
import MobiGlas from './components/mobiglas/MobiGlas.jsx';
import Home from './apps/Home.jsx';
import Doctrine from './apps/Doctrine.jsx';
import Joining from './apps/Joining.jsx';
import Path from './apps/Path.jsx';
import Operations from './apps/Operations.jsx';
import BookOfBlood from './apps/BookOfBlood.jsx';
import Faq from './apps/Faq.jsx';
import Support from './apps/Support.jsx';
import Members from './apps/Members.jsx';

// Every page is an app inside the mobiGlas shell. The paths are listed in APPS (src/data/org.js).
const router = createBrowserRouter(
  [
    {
      Component: MobiGlas,
      children: [
        { path: '/', Component: Home },
        { path: '/doctrine', Component: Doctrine },
        { path: '/joining', Component: Joining },
        { path: '/path', Component: Path },
        { path: '/operations', Component: Operations },
        { path: '/book-of-blood', Component: BookOfBlood },
        { path: '/faq', Component: Faq },
        { path: '/support', Component: Support },
        { path: '/members', Component: Members },
        { path: '*', Component: Home },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
