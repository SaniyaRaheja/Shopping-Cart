import React from 'react'
import {FaShoppingCart} from "react-icons/fa"
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { SiNike } from "react-icons/si";
function Navbar() {
  const cart=useSelector(state=>state.cart)
  return (
    
    <nav className='flex justify-around items-center h-20 max-w-[100vw] mx-auto bg-slate-900'>
      <NavLink to="/">
        <SiNike className='text-white text-[45px]'/>
        
      </NavLink>


        <div className='flex itmems-center font-medium text-slate-100 mr-5 space-x-6'>
            <NavLink to="/">
                <p>Home</p>
            </NavLink>
           
           <NavLink to="/cart" className='relative '>
                { cart.length>0 && <span className='absolute top-[-8px] right-[-4px] bg-green-500 rounded-[50%] w-[12px] h-[12px] text-center animate-bounce p-1 text-[8px]'><p className='absolute top-[1px]'>{cart.length}</p></span>}
                <FaShoppingCart/>
            </NavLink>
           
        </div>

    </nav>
  )
}

export default Navbar
