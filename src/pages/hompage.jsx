import React, { useState } from 'react'
import Navbar2 from '../component/navbar/navbar2';
import { Link, useNavigate } from 'react-router-dom';

function Hompage() {

  const [buttoncolor , setbuttoncolor]= useState("");
  const [Error , setError]= useState("");
  const navigate = useNavigate();

  const quizcolor = ()=>{

    if(!buttoncolor){
      return "#FFF4F7";
    }else{
      return "#FCE4EC";
    }
  }

  const handleClick = (e) => {
    e.preventDefault();

    if (!buttoncolor.trim()) {
      // 👈 if input is empty or only spaces
      setError("Please enter your quiz code");
      return;
    } else {
      setError(""); // clear error
      navigate("/appquiz"); // go to next page
    }
  };
  return (
    <div className='bg-[#FCE4EC] w-full text-[#001F3F] h-lvh'>
      <Navbar2/>
      <div className='text-center'>
      <h1 className='text-4xl'>Make Learning Fun!</h1>
       
      <div className=' flex justify-center items-center text-center m-5 '>
      <p className=''>Create engaging quizzes and challenge your friends. Join thousands of educators making learning interactive and enjoyable.</p>
      </div>
     </div>

  <div className=' flex items-center justify-center'>
    <div className='size-79 bg-white text-center  m-8 p-5 rounded-2xl shadow-lg transition duration-700 ease-out-in hover:scale-107'>
          <div>
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-amber-500 ml-25  mt-3">
          <img
          src="/plusdg.png"
          alt="plus icon"
          className="w-6 h-6 "
        />
        </div>

        <div className='p-5'>
          <h2>Create a Quiz</h2>
          <p>
            Build your own interactive quiz with multiple choice questions
          </p>
        </div>

  <div>
    <Link to='/createnewquiz'>
  <button
    style={{
      width: '90%',
      padding: '8px',
      background: '#FCE4EC',
      borderRadius: '20px',
      marginTop: '20px',
      border: 'none',
      transition: '0.3s',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => (e.target.style.background = '#F8BBD0')} // lighter pink
    onMouseLeave={(e) => (e.target.style.background = '#FCE4EC')}
  >
    Get started
  </button>
  </Link>
</div>

        </div>
  </div>

  <div className='size-79 bg-white text-center  m-8 p-5 rounded-2xl shadow-lg transition duration-700 ease-out-in hover:scale-107'>
          <div>
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-amber-500 ml-25 mt-3">
          <img
          src="/people.png"
          alt="plus icon"
          className="w-7 h-7"
        />
        </div>

        <div className='p-5'>
          <h2>Join a Quiz</h2>
          <p>
           Enter a quiz code to join an existing quiz session
          </p>
        </div>

        <div>
          <form action="">
            <div className='flex-col'>
            <div>
            <input style={{border:'2px solid #FCE4EC', outline:'none', width:'80%', padding:'3px', borderRadius:'10px'}} onChange={(e)=> setbuttoncolor( e.target.value)} type="code" name='code' placeholder='Enter quiz code' required/>
            </div>
            {/*  Error message under input */}
            {Error && (
              <p style={{ color: "red", fontSize: "13px", marginTop: "px" }}>
                {Error}
              </p>
            )}
            <div>
            <button onClick={handleClick} style={{background: quizcolor(),width: '90%',padding: '8px', borderRadius: '20px',marginTop: '20px',border: 'none',transition: '0.3s',cursor: 'pointer',}}>join quiz</button>
            </div>
            </div>
          </form>
          
        </div>
        </div>
  </div>
  </div>
    </div>
  )
}

export default Hompage;
