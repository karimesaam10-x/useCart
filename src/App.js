 import React from "react";
 import Navbar from "./Home/Navbar";
import Header from "./Home/Header";
import About from "./Home/About";
import Device from "./Home/Device";
import Age from "./Home/Age";
import Download from "./Home/Download";
import Apped from "./Home/Apped";
import Footer from "./Home/Footer";
import Cart from "./Cart";
import { CartProvider } from "react-use-cart";
 function App (){
  const person =[
    {id: 1 , firstName: "ezz" , lastName: "omar" , color:"black"},
    {id: 2 , firstName: "fares" , lastName: "zaki" , color:"yellow"},
    {id: 3 , firstName: "mariam" , lastName: "mohamed" , color:"green"},
    {id: 4 , firstName: "karim" , lastName: "mahmoud" , color:"gold"},
    {id: 5 , firstName: "fouad" , lastName: "youssef" , color:"blue"},
  ]

  return (
    <CartProvider>
       <Navbar/>
       <Header/>
       <About/>
       <Device/>
       <Age/>
       <Download/>
       <Apped/>
       <Footer/>
       <Cart  allData={person}/>

      </CartProvider>
  )
 }
 export default App;