import React, { useEffect, useState } from 'react'
import { NavLink , Link , Route,Routes, useNavigate} from 'react-router-dom';

function Signup() {

const[Email , setEmail] = useState("");
const[password , setpassword] = useState("");
const[signup , setsignup] = useState(null);
const navigate = useNavigate();


const usetheformation = (e) => {
    e.preventDefault(); // stop page reload

    //  Step 1: Check if user filled all inputs
    if (!Email.trim() || !password.trim()) {
      alert("Please fill in all fields");
      return;
       //  stop the function — do NOT go to next page
    }//  Step 2: (Optional) Add more checks
    else if (password.length < 6 || !password.includes("@")) {
      alert("Password must be at least 6 characters and you most include this boss @ please");
      return;
    }
    

    //  Step 3: Everything is valid — continue
    alert("Signup successful!");

    setEmail("");
    setpassword("");
    
    setTimeout(()=>{
      navigate("/homepage"); // 👈 redirect user to another page
    }, 2000);
    
  };



  return (
    <div className='w-140  bg-white flex justify-center m-10 rounded shadow-lg justify-items-start'>
      <div>
      <div className='text-center m-6 text-2xl'>
        <h1>Sign In</h1>
      </div>
      <div className='text-center mb-3'>
        <h5>Enter your credentials to access your account</h5>
      </div>
    <form style={{textAlign:'start', padding:'50px'}} action="">
      <div>
      <div className='flex gap-1 m-4'>
        <img src="./email.png" alt="" />
        <h4 className=''>Email</h4>
      </div>
      <input type="email" placeholder='Enter your email' value={Email}  onChange={(e)=>setEmail(e.target.value )} style={{padding:'7px' , width:'80%', border:'2px solid #FCE4EC', borderRadius:'10px', outline:'none' ,marginBottom:'20px'}} name='email' required/>

      <div className='flex m-4'>
        <img className='w-6' src="./password.png" alt="" />
        <h4 className=''>Password</h4>
      </div> 
    <input type="password" placeholder='Enter your password' value={password} onChange={(e)=>setpassword(e.target.value )}  style={{padding:'5px' , width:'80%', border:'2px solid #FCE4EC', borderRadius:'10px', outline:'none' , marginBottom:'20px'}} name='password' required/>
      </div>
      
      <div className='flex  w-107 p-2  bg-[#FCE4EC] rounded-3xl text-2 text-[#001F3F] transition duration-700 ease-out-in hover:scale-105 justify-center mb-9 cursor-progress'>
        <img className='w-7' src="./person.png" alt="" />
        <button type='submit' onClick={usetheformation} className='cursor-progress'>Sign in</button>
      </div>
      <div>
        <h5 className='hover:underline underline-offset-1 cursor-pointer text-2 text-center m-6'>Forgot your password?</h5>
      </div>
    <div style={{
  display: 'flex',
  alignItems: 'center',
  textAlign: 'center',
}}>
  <div style={{
    flex: 1,
    height: '2px',
    backgroundColor: '#ccc',
    maxWidth: '100px'
  }}></div>
  <span style={{
    color: '#334155',
    fontWeight: '500',
    fontSize: '12px',
    letterSpacing: '1px',
    // textAlign:'center',
    // display:'flex',
    // justifyContent:'center'
    // backgroundColor: '#f8fffe' // matches your light background
  }}>
    DON'T HAVE AN ACCOUNT?
  </span>
  <div style={{
    flex: 1,
    height: '2px',
    backgroundColor: '#ccc',
    maxWidth: '100px'
  }}></div>
</div>
  <div>
  <Link to="/createnewaccount">
      <button className='w-108 p-2 border-4 border-[#FCE4EC] rounded-3xl text-2 text-[#001F3F] transition duration-700 ease-out-in hover:scale-105 cursor-progress m-8' type="button">Create a new account</button>
  </Link>

  </div>
    </form>
    </div>
    </div>
  )
}

export default Signup;
