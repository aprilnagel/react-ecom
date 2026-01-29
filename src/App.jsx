import { BrowserRouter, Routes, Route } from "react-router-dom"
//browserrouter is a component that enables routing in a react application. it keeps track of the browsing history of the user and allows for navigation between different components based on the URL.going back a page or forward a page is all handled by the browserrouter component.
// routes is a component that defines a set of routes for the application. it is used to specify which component should be rendered for a given URL path.
// route is a component that defines a single route. it takes two main props: path and element. the path prop specifies the URL path for the route, and the element prop specifies the component to be rendered when the route is matched.

import Home from "./pages/Home"
import Favorites from "./pages/Favorites/Favorites"
import Cart from "./pages/Cart/Cart"
import Checkout from "./pages/Checkout/Checkout"
import ProductSearch from "./pages/ProductSearch/ProductSearch"
import Navbar from "./components/Navbar/Navbar"
import ProductDetail from "./pages/ProductDetails/ProductDetail"
import { ToastContainer } from 'react-toastify';
import { useState } from "react"

function App() {
  const [favorites, setFavorites] = useState([])

  const toggleFavorite = (productId) => {
    setFavorites((prevFavorites => prevFavorites.includes(productId) ? prevFavorites.filter(id => id !== productId) : [...prevFavorites, productId]))
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products/search" element={<ProductSearch favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/products/:id" element={<ProductDetail favorites={favorites} toggleFavorite={toggleFavorite} />} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </BrowserRouter>
  )
}

export default App
