 import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '../../component/navbar';
import Signup from '../signup';

function Appquiz() {
  return (
  <div className="w-full bg-[#FCE4EC]">
    
      <Navbar />
      <div className='flex gap-40'>
      <div>
      <div className='w-xl text-[#001F3F] bg-white rounded shadow-lg p-3 m-8'>
        
        <h1 className=' font-medium text-2xl m-4 font-sans '>Welcome to IQ BattleGround!</h1>
        <p className='ml-5 mb-8'>
          Create engaging, interactive quizzes and host live quiz sessions that bring learning to life. Perfect for teachers, trainers, and anyone who wants to make learning fun and interactive.
        </p>
        <div className='flex gap-6'>
          <img className='w-10 flex justify-center items-center' src="./people.png" alt="" />
          <p>Join thousands of educators worldwide</p>
        </div>
      </div>

      <div>
        <h1 className='text-[#001F3F] text-3xl ml-7'>How It Works</h1>
        <div>


          <div className='flex gap-8 m-4'>
            <div>
              <img src="./plus sign.png" alt="" />
            </div>
            <div>
              <h3 className='text-[#001F3F] text-2xl'>Create Quizzes</h3>
              <p className='text-[#001F3F]'>
                Build interactive quizzes with multiple choice questions, timers, and custom scoring
              </p>
            </div>
          </div>

      <div>

          <div className='flex gap-7 m-4'>
            <div className='' >
              <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="50" height="50" viewBox="0 0 24 24">
                <path d="M 18 2 C 16.35499 2 15 3.3549904 15 5 C 15 5.1909529 15.021791 5.3771224 15.056641 5.5585938 L 7.921875 9.7207031 C 7.3985399 9.2778539 6.7320771 9 6 9 C 4.3549904 9 3 10.35499 3 12 C 3 13.64501 4.3549904 15 6 15 C 6.7320771 15 7.3985399 14.722146 7.921875 14.279297 L 15.056641 18.439453 C 15.021555 18.621514 15 18.808386 15 19 C 15 20.64501 16.35499 22 18 22 C 19.64501 22 21 20.64501 21 19 C 21 17.35499 19.64501 16 18 16 C 17.26748 16 16.601593 16.279328 16.078125 16.722656 L 8.9433594 12.558594 C 8.9782095 12.377122 9 12.190953 9 12 C 9 11.809047 8.9782095 11.622878 8.9433594 11.441406 L 16.078125 7.2792969 C 16.60146 7.7221461 17.267923 8 18 8 C 19.64501 8 21 6.6450096 21 5 C 21 3.3549904 19.64501 2 18 2 z M 18 4 C 18.564129 4 19 4.4358706 19 5 C 19 5.5641294 18.564129 6 18 6 C 17.435871 6 17 5.5641294 17 5 C 17 4.4358706 17.435871 4 18 4 z M 6 11 C 6.5641294 11 7 11.435871 7 12 C 7 12.564129 6.5641294 13 6 13 C 5.4358706 13 5 12.564129 5 12 C 5 11.435871 5.4358706 11 6 11 z M 18 18 C 18.564129 18 19 18.435871 19 19 C 19 19.564129 18.564129 20 18 20 C 17.435871 20 17 19.564129 17 19 C 17 18.435871 17.435871 18 18 18 z"></path>
              </svg>
            </div>
            <div>
              <h3 className='text-[#001F3F] text-2xl'>Share & Host</h3>
              <p className='text-[#001F3F]'>
                Generate quiz codes for students to join and participate in real-time
              </p>
            </div>
          </div>
        </div>

       
          <div className='flex gap-7 m-4'>
            <div>
              <img style={{ width: '50px' }} src="./play.png" alt="" />
            </div>
            <div>
              <h3 className='text-[#001F3F] text-2xl'>Play Together</h3>
              <div>
                <p className='text-[#001F3F]'>
                  Experience live quiz sessions with instant feedback and scoring
                </p>
              </div>
            </div>
          </div>

          <div className='flex gap-4 m-4'>
            <div>
              <img className='w-15' src="./trophy.png" alt="" />
            </div>
            <div>
              <h3 className='text-[#001F3F] text-2xl'>Track Results</h3>
              <div>
                <p className='text-[#001F3F]'>
                  View detailed results and analytics to understand performance
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className='size-100 bg-white m-10 h-1/3 rounded shadow-lg p-3'>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2 , 50%)', margin: '20px', color: '#001F3F', padding: '10px', gap: '30px' }}>
            <div>
              <img src="./flash.png" alt="" />
              <div>
                <h4>Real-time Play</h4>
              </div>
            </div>

            <div>
              <img src="./people.png" alt="" />
              <div>
                <h4>Multi-player</h4>
              </div>
            </div>

            <div>
              <img className='w-9' src="./trophy.png" alt="" />
              <div>
                <h4>Scoring System</h4>
              </div>
            </div>

            <div>
              <img src="./book.png" alt="" />
              <div>
                <h4>Easy Creation</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='flex justify-center relative'>
        <div className=''>
        
        </div>
        </div>
         
</div>

      <div className=''>
        <Signup />
      </div>
      </div>
      


      
      </div>
  )
}

export default Appquiz;
