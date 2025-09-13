import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Portfolio from './Components/Portfolio'
import Contact from './Components/Contact'
import Home from './Components/Home'

export default function App() {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<Navbar/>,
      children: [
        {index:true , element:<Home/>},
        {path:"about" , element:<About/>},
        {path:"portfolio" , element:<Portfolio/>},
        {path:"contact" , element:<Contact/>},
      ],
    },
  ]);
  return <RouterProvider router={router}/>
}
