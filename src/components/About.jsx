import React from 'react'

function About() {
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
        <h1 className='font-["Neue_Montreal"] text-[3.5vw] leading-tight w-full tracking-tight'>
            Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
        </h1>
        <div className='w-full flex gap-5 border-t-[1px] pt-20 mt-20 border-[#A5BC57]'>
            <div className='w-1/2'>
                <h1 className='text-6xl'>Our approach:</h1>
                <button className='flex items-center uppercase gap-10 px-10 py-6 mt-8 bg-zinc-900 rounded-full text-white'>
                    Read More
                    <div className='w-2 h-2 bg-zinc-100 rounded-full'></div>
                </button>
            </div>
            <div className='w-1/2 h-[70vh] rounded-3xl overflow-hidden'>
                <img
                    src='https://m.media-amazon.com/images/M/MV5BMWMxNGQxYTAtNGEyNC00MDc2LTg5OWItNDY3MjIwZDExNDI4XkEyXkFqcGdeQXRyYW5zY29kZS13b3JrZmxvdw@@._V1_.jpg'
                    alt='ochi image'
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    </div>
  )
}

export default About