import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout';
import Home from './Pages/Home';
import MealDetails from './Pages/MealDetails';
import NotFound from './Pages/NotFound';

function App() {
  const router = createBrowserRouter([
    {
      path: '', element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: '/meal-details', element: <MealDetails /> },
        { path: '*', element: <NotFound /> }
      ]
    }
  ])


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
