import React, { useState } from 'react'
import './Navbar.css'
import logo from '../assets/logo.png';
import chariot_icon from '../assets/panier.png';


const Navbar = () => {

    const [menu,setMenu] =useState("shop");

  return (
    <div className='navbar'> 
      <div className='nav-logo'>
        <img className='logo' src={logo} alt="" />
        <p>Trelos</p>
      </div>
      <ul className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}>Shop <hr /></li>
        <li onClick={()=>{setMenu("wood")}}>wood</li>
        <li onClick={()=>{setMenu("material1")}}>material2</li>
        <li onClick={()=>{setMenu("material2")}}>material3</li>
      </ul>
      <div className='nav-login-cart'>
        <button>Login</button>
        <img className='icons' src={chariot_icon} alt="" />
        <div className="nav-cart-count">0</div>
      </div>
    </div> 
    
  )
}

export default Navbar
