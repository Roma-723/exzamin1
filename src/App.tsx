import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/layout/layout';
import Home from './pages/home/home';
import GetByIdSync from './pages/getByIdSync/getByIdSync';

const App = () => {
    const router = createBrowserRouter([
    {
      path: "/", element: <Layout />, children: [
        { path: "home", element: <Home /> },
        { path: "/info/:id", element: <GetByIdSync /> },
      ]
    }
  ])
   return <RouterProvider router={router} />
}

export default App
