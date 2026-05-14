import { motion } from 'framer-motion'
import React from 'react'

function Marquee() {
  return (
    <div className='w-full py-10 rounded-tl-2xl rounded-tr-2xl bg-[#004D43]'>
        <div className='text border-t-2 border-b-2 border-zinc-300 flex overflow-hidden whitespace-nowrap'>
            <motion.h1 initial={{x: 0}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity, duration: 10}} className='text-[15vw] leading-none font-["Founders_Grotesk_X-Condensed"] uppercase -mb-10 p-10 font-semibold pr-20'>we are ochi</motion.h1>
            <motion.h1 initial={{x: 0}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity, duration: 10}} className='text-[15vw] leading-none font-["Founders_Grotesk_X-Condensed"] uppercase -mb-10 p-10 font-semibold pr-20'>we are ochi</motion.h1>
            <motion.h1 initial={{x: 0}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity, duration: 10}} className='text-[15vw] leading-none font-["Founders_Grotesk_X-Condensed"] uppercase -mb-10 p-10 font-semibold pr-20'>we are ochi</motion.h1>
        </div>
    </div>
  )
}

export default Marquee