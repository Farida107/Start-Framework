import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from './Footer';
import About from './About';
import Portfolio from './Portfolio';
import Contact from './Contact';

export default function Navbar() {
  return (
    <>
   <nav className='navbar navbar-dark fixed-top py-3' style={{backgroundColor: '#2C3E50' }}>
    <div className="container">
        <Link className='text-uppercase fw-bold text-white text-decoration-none fs-2' to="/">start framework</Link>
        <div>
         <ul className='ms-auto text-uppercase fw-bold list-unstyled d-flex p-3'>
        <li className='nav-item'>
            <Link className='navlink text-decoration-none text-white p-3' to='/About'>About</Link>
        </li>
        <li className='nav-item'>
            <Link className='navlink text-decoration-none text-white p-3' to='/Portfolio'>Portfolio</Link>
        </li>
        <li className='nav-item'>
            <Link className='navlink text-decoration-none text-white p-3' to='/Contact'>Contact</Link>
        </li>
         </ul>
        </div>
    </div>
   </nav>
    
    <div style={{marginTop:"90px"}}>
        <Outlet/>
    </div>
    <Footer/>
    </>
  );
}
