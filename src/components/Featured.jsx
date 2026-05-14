import { motion } from 'framer-motion'
import React, { useState } from 'react'

function Featured() {
    const [isHoveringFirst, setHoveringFirst] = useState(false);
    const [isHoveringSecond, setHoveringSecond] = useState(false);

    return (
        <div className='w-full py-20'>
            <div className='w-full px-20 pb-20 border-b-[1px] border-zinc-700'>
                <h1 className='text-7xl font-["Neue_Montreal"] tracking-tight'>Featured projects</h1>
            </div>
            <div className='px-20'>
                <div className='cards w-full flex gap-10 mt-10'>
                    {/* First Card */}
                    <div
                        onMouseEnter={() => setHoveringFirst(true)}
                        onMouseLeave={() => setHoveringFirst(false)}
                        className='cardcontainer relative w-1/2 h-[80vh]'
                    >
                        <h1 className='absolute flex text-[#CDEA68] left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-6xl leading-none tracking-tighter overflow-hidden'>
                            {"SALIENCE LABS".split('').map((item, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ y: "100%" }}
                                    animate={isHoveringFirst ? { y: "0" } : { y: "100%" }}
                                    transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                                    className='inline-block'
                                >
                                    {item === ' ' ? '\u00A0' : item}
                                </motion.span>
                            ))}
                        </h1>
                        <div className='w-full h-full rounded-xl overflow-hidden'>
                            <img
                                className='w-full h-full object-cover'
                                src='https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png'
                                alt='Salience Labs'
                            />
                        </div>
                    </div>

                    {/* Second Card */}
                    <div
                        onMouseEnter={() => setHoveringSecond(true)}
                        onMouseLeave={() => setHoveringSecond(false)}
                        className='cardcontainer relative w-1/2 h-[80vh]'
                    >
                        <h1 className='absolute flex text-[#CDEA68] right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-6xl leading-none tracking-tighter overflow-hidden'>
                            {"CARDBOARD SPACESHIP".split('').map((item, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ y: "100%" }}
                                    animate={isHoveringSecond ? { y: "0" } : { y: "100%" }}
                                    transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
                                    className='inline-block'
                                >
                                    {item === ' ' ? '\u00A0' : item}
                                </motion.span>
                            ))}
                        </h1>
                        <div className='w-full h-full rounded-xl overflow-hidden'>
                            <img
                                className='w-full h-full object-cover'
                                src='https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png'
                                alt='Cardboard Spaceship'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Featured
