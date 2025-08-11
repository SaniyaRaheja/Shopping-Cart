import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-hot-toast';
import {add,remove} from '../redux/Slices/CartSlice'

function Product({product}) {

    const cart=useSelector((state)=>state.cart)

    const dispatch=useDispatch();

    function addToCart(){
    
      dispatch(add(product))
      toast.success("Item added to cart")
    }
    function removeFromCart(){
     
      dispatch(remove(product.id));
      toast.error("Item removed from cart")
    }
    
    
  return (
    <div className='flex flex-col items-center justify-between hover:scale-110 transition duration-300 ease-in gap-3 p-4 mt-10 ml-5 rounded-xl
    shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] '>
      <div>
        <p className='text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1'
        >{product.title}</p>
      </div>

      <div>
        <p className='text-[10px] w-40 text-gray-400 font-normal text-left'
        >{product.description.split(" ").slice(0,10).join(" ")+"..."}</p>
      </div>

      <div>
        <img 
        className='h-[180px]'
        src={product.image}></img>
      </div>
    <div className='flex justify-between gap-12 items-center w-full mt-5'>
      <div >
        <p className='text-green-600 font-semibold'
        >${product.price}</p>
      </div>

      {
        cart.some((p)=>p.id===product.id)?
        (<button className='rounded-full font-semibold text-gray-700 border-2 border-gray-700 uppercase p-1 text-[12px] px-3
          hover:bg-gray-700
          hover:text-white transition duration-300 ease-in
          '
          onClick={removeFromCart}>Remove Item</button>):
        (<button  className='rounded-full font-semibold text-gray-700 border-2 border-gray-700 uppercase p-1 text-[12px] px-3
          hover:bg-gray-700
          hover:text-white transition duration-300 ease-in
          '
          onClick={addToCart}>Add to Cart</button>)
      }
      </div>
    </div>
  )
}

export default Product
