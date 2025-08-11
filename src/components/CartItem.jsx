import React from 'react'
import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { remove } from '../redux/Slices/CartSlice';
import { toast } from 'react-hot-toast';
function CartItem({product}) {
    const dispatch=useDispatch()

    function removeFromCart(){
        dispatch(remove(product.id))
        toast.success("Removed from cart!")
    }
  return (
    <div>
        <div className='flex gap-12 w-[75%]'>
            <div>
                <img className='h-[250px] w-[250px]'
                src={product.image}></img>
            </div>
           <div className="flex flex-col gap-6">

                    <h1 className='font-bold text-[30px]'
                    >{product.title}</h1>
                    <h1 className=''
                    >{product.description.split(" ").splice(0,10).join(" ")+"..."}</h1>
                
    
                <div className='flex justify-between'>
                    <p className='text-[30px] text-green-600 font-semibold'>${product.price}</p>
                    <div className='bg-pink-200 rounded-full w-[20px] h-[20px] p-6 text-3xl relative'
                     onClick={()=>removeFromCart()}>
                        
                        <div className='absolute top-[9px] left-[9px] text-red-900'><MdDelete/></div>
                        </div>
                </div>
            </div> 

           
        </div>
        <div className='bg-gray-700 h-[2px] m-4 w-[85%]'
        ></div>
    </div>
  )
}

export default CartItem
