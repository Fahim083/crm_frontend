import { useState } from 'react'
import {Route,createBrowserRouter,RouterProvider,createRoutesFromElements, Navigate} from 'react-router'


// Page
import HomePage from './Pages/HomePage/HomePage.jsx'
import LoginPage from './Pages/LoginPage/LoginPage.jsx'

function App() {
 const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' >
      <Route path="login" element={<LoginPage/>}/>
      <Route path="">
      <Route index element={<Navigate to="/home"/>} />
      <Route path="home" element={<HomePage/>}/>
      </Route>
    </Route>
  )
 )


  return <RouterProvider router={router}/>
  
}

export default App
