import React from 'react'
import { useNavigate } from 'react-router-dom'

function  Home() {
    const Navigate= useNavigate();
    function handleclick(){
        Navigate('/about')

    }
  return (
    <div> Home page

        <button className='border-3xl bg-black text-white mx-10 my-10' onClick={handleclick}>
            Move to About Page
        </button>
    </div>
    
  )
}

export default  Home