import React, { useEffect, useState } from 'react'
import {useSelector} from "react-redux"
import CartItem from "../components/CartItem"
import { NavLink } from 'react-router-dom'
function Cart() {   

    const cart=useSelector((state)=>state.cart)
    
    const [totalAmount,setTotalAmount]=useState(0)

    
  useEffect(() => {
      let sum=0;
      for(let i=0;i<cart.length;i++){
        sum+=cart[i].price
      }
      setTotalAmount(sum)
  }, [cart]);

  return (
    <div className='flex justify-center items-center w-[80vw] mx-auto'>
      {cart.length>0
        ?(
          <div className='flex justify-between '>

                <div className='gap-4 flex flex-col mt-[40px]'>
                  {cart.map(product=><CartItem key={product.id} product={product}/>)}
                </div>

              <div className='flex flex-col justify-between  mt-[40px]'>

                  <div>
                    <div className='uppercase text-green-600 text-[20px] mb-[-20px]'>Your cart</div>
                    <div className='text-green-600 text-[50px] font-bold uppercase'>Summary</div>
                    <p className='mt-4 mb-4 font-bold text-[20px]'>
                      <span>Total Items : {cart.length}</span>
                    </p>
                  </div>


                  <div className='flex flex-col text-[24px]'>
                    <p
                    >Total Amount : 
                    <span className='font-bold'> ${totalAmount}</span>
                   </p>
                   <button className='bg-green-600 rounded-full py-2 px-4'
                   >Check Out</button>
                  </div>
              </div>
          </div>
          
        
      )
        
        :<div className='flex justify-center items-center flex-col'>
            <p className='mt-[280px] mb-[20px]'>Your cart is Empty!</p>
            <NavLink to="/">
                <button className='bg-green-600 rounded-[20px] py-2 px-4'
                >Shop Now</button>
            </NavLink>
        </div>

      }
      
      
    </div>
  )
}

export default Cart
