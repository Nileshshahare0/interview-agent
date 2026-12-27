import React from 'react'
import { VscRobot } from "react-icons/vsc";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
function Auth() {

    const handleGoogleAuth = async()=>{
        try {
            const response = await signInWithPopup(auth,provider)
            console.log(response)
        } catch (error) {
            console.log(error);
            
        }
    }

  return (
    <div className='w-full min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20'>
        <motion.div
        initial = {{opacity:0 , y:-40}}
        animate={{opacity:1 , y:0}}
        transition={{duration:1.05}}
         className = 'w-full max-w-md p-8 rounded-3xl bg-white shadow-2xl border border-gray-200'>
            <div className='flex item-center justify-center gap-3 mb-6'>
                <div className='bg-black text-white p-2 rounded-lg'>
                    <VscRobot size={18}/>
                </div>
                <h2 className='font-semibold text-lg'>InterView.Ai</h2>
            </div>
            <h1 className='text-2xl md:text-3xl font-semibold text-center leading-sung mb-4'>
                Continue with {" "}
                <span className='bg-violet-100 text-voilet-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                    <IoSparkles size={17}/>
                    Ai Smart Interview
                </span>
                <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8'>
                    Sign in to start AI-powered mock interviews, track your progress , and unlock detailed performance insights.
                </p>
                <motion.button 
                onClick={handleGoogleAuth}
                whileHover={{opacity:0.9 , scale:1.03}}
                whileTap={{opacity:1 ,scale:0.98}}
                className='w-full text-sm flex items-center justify-center  gap-3 py-3 bg-black text-white rounded-full shadow-md'>
                    <FcGoogle size = {23}/>
                    Continue with Google
                </motion.button>
            </h1>
        </motion.div>
    </div>
  )
}

export default Auth
