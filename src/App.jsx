import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import Product from './pages/Product'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import About from './pages/About'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div className='px-5 sm:px-[5vh] md:px-[7vh] lg:px-[9vh]'>
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={<Home/>}/>
        <Route path={'/about'} element={<About/>} />
        <Route path={"/collection"} element={<Collection/>}/>
        <Route path={"/contact"} element={<Contact/>}/>
        <Route path={"/login"} element={<Login/>}/>
        <Route path={"/Orders"} element={<Orders/>}/>
        <Route path={"/product/:productId"} element={<Product/>}/>
        <Route path={"/cart"} element={<Cart/>}/>
        <Route path={"/place-order"} element={<PlaceOrder/>}/>

        
      </Routes>
      <Footer/>

    </div>
  )
}

export default App