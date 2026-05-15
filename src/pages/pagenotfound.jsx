import React, { useEffect, useState } from 'react'
import Navbar from '../component/navbar';

function Pagenotfound() {

    const[message , setmessage] = useState(false)

    useEffect(()=>{
    setTimeout(() => {
    setmessage(true)
    }, 2000);
    },[]); 

return (
<div>
    <Navbar/>
   <div className='text-4xl text-center m-50'>
      {message ?(
        <>
        <h1>404</h1>
        <h1>Page not found</h1>
      </>
      ) :(<h1>loading...</h1>) }
    </div> 
    </div>
  )
}

export default Pagenotfound;
