
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/home'
import { BrowserRouter as Router,Routes,Route, BrowserRouter } from 'react-router-dom';
import ProductDetailStatic from './pages/ProductDetail';
import { useState } from 'react';
import Contact from './pages/contact';
import Cart from './pages/cart';
function App() {
  const[cartItem,setCartItem]=useState([]);
  return (
   <div>
    <Header cartItem={cartItem}/>
    <BrowserRouter>
      <Routes>
       <Route path="/" element={<Home/>}/>
       <Route path="/product/:id" element={<ProductDetailStatic cartItem={cartItem} setCartItem={setCartItem}/>}/>
       <Route path="/contact" element={<Contact/>}/>
       <Route path='/cart' element={<Cart/>}></Route>
      </Routes>
    </BrowserRouter>
    <Footer/>
   </div>
  )
}

export default App
