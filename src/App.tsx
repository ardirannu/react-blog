import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import BlogList from './pages/BlogList'
import BlogDetail from './pages/BlogDetail'
import BlogCreateEdit from './pages/BlogCreateEdit'
import { ToastContainer } from 'react-toastify'

const router = createBrowserRouter([
  {
    path: '/',
    element: <BlogList />
  },
  {
    path: '/create',
    element: <BlogCreateEdit mode='create' />
  },
  {
    path: '/blog/:id',
    element: <BlogDetail />
  },
  {
    path: '/blog/:id/edit',
    element: <BlogCreateEdit mode='edit' />
  },
])
function App() {

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  )
}

export default App
