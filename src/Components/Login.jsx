import React,{useState} from 'react'

function Login() {
    const [isLoginMode, setIsLoginMode] = useState(true);
  return (
    <div className='w-[430px], bg-white p-8 rounded-2xl shadow-lg'>
        {/* header title */}
        <div className='flex justify-center mb-4'>
            <h2 className='text-3xl font-semibold text-center'>{isLoginMode ? "Login" : "Sign Up"}</h2>
        </div>
        {/*tab buttons */}
        <div className='relative flex h-12 mb-6 border-gray-300 rounded-full overflow-hidden'>
            <button onClick={() => setIsLoginMode(true)} className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? " text-white bg-blue-500" : "text-black bg-gray-200"}`}>     
            Login</button>
            <button onClick={() => setIsLoginMode(false)} className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? " text-white bg-blue-500" : "text-black bg-gray-200"}`}>Sign Up</button>
            <div className={`absolute top-0 h-full w-1/2 bg-gradient-to-r, from-blue-700 via-cyan-200 ${isLoginMode ?"left-0" : "left-1/2"} transition-all duration-300`}></div>
        </div>
        {/* form */}
        <form className='space-y-4'>
            {!isLoginMode && (
                <input type="text" placeholder='Name' required className='w-full p-3 border-b-2 border-gray-300 outline-none  focus:border-cyan-500 placeholder-gray-500' />
            )}

            {/*shared fields*/}
            <input type="email" placeholder='Email' required className='w-full p-3 border-b-2 border-gray-300 outline-none  focus:border-cyan-500 placeholder-gray-500'/>
            <input type="password" placeholder='Password' required className='w-full p-3 border-b-2 border-gray-300 outline-none  focus:border-cyan-500 placeholder-gray-500' />
            {/*signup only field*/}
            {!isLoginMode && (
                <input type="password" placeholder='Confirm Password' required className='w-full p-3 border-b-2 border-gray-300 outline-none  focus:border-cyan-500 placeholder-gray-500' />
            )}
{/*forget password link*/}

{isLoginMode && (
    <div className='text-right'>
        <p className='text-cyan-600 hover:underline'>Forgot Password</p>    
    </div>
)}
          {/*shared button*/}
            <button className='w-full p-3 bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-200 text-white text-lg font-medium rounded-full  hover:opacity-90 transition'>{isLoginMode ? "Login" : "Sign Up"}</button>
       </form>

       {/*switch link*/}
       <p className='text-center text-gray-600'>{isLoginMode ? "Don't have an account?" : "Already have an account?"}  <a href="#" onClick={(e)=> setIsLoginMode(!isLoginMode)} className='text-cyan-600 hover:underline'>{isLoginMode ? "Sign Up now" : "Login now"}</a>  </p>
    </div>
  )
}
export default Login