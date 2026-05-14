import React from 'react'
import { FaArrowUp } from "react-icons/fa6";

function LandingPage() {
    return (
        <div className='w-full h-screen bg-zinc-900 pt-1'>
            <div className='textstructure mt-40 px-20'>
                {["We Create", "Eye Opening", "Presentation"].map((item, index) => {
                    return <div className='masker'>
                        <div className='w-fit flex'>
                            {index === 1 && <div className='w-[9vw] h-[5vw] relative bg-red-500'>
                                    <img
                                        src="https://ochi-clone-website.vercel.app/_next/image?url=%2Fcontent-image01.jpg&w=3840&q=75"
                                        alt="Your alt text"
                                        className="w-full h-full object-cover"
                                    />
                                </div>}
                            <h1 className='uppercase text-[6vw] leading-[6vw] tracking-tighter font-["Founders_Grotesk_X-Condensed"] font-bold'>
                                {item}
                            </h1>
                        </div>
                    </div>
                })}
            </div>
            <div className='border-t-[1px] border-zinc-700 mt-32 flex justify-between items-center py-5 px-20'>
                {["For private and public companies", "From the first pitch to IPO"].map((item, index) => (
                    <p className='text-md font-light tracking-tight leading-none'>{item}</p>
                ))}
                <div className='start flex items-center gap-5'>
                    <div className='px-4 py-2 border-[2px] border-zinc-500 font-light text-md uppercase rounded-full'>start the project</div>
                    <div className='w-10 h-10 border-[2px] border-zinc-500 flex rounded-full items-center justify-center'>
                        <span className='rotate-[45deg]'>
                            <FaArrowUp />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingPage