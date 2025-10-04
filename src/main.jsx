import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Layout/Root'
import Home from './Pages/Home/Home'
import Support from './Pages/Support/Support'
import Blog from './Pages/Blog/Blog'
import Helpdesk from './Pages/Helpdesk/Helpdesk'
import Loding from './Loding'

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        hydrateFallbackElement: <Loding></Loding>,
        loader: () => fetch('https://openapi.programming-hero.com/api/plants'),
        Component: Home
      },
      {path: 'support',
        Component: Support
      },
      {
        path: 'blog',
        Component: Blog
      },
      {
        path: 'helpdesk',
        Component: Helpdesk
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
