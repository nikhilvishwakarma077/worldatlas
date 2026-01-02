import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
    return (
        <main className='w-full'>
            <div className='px-25 py-10 grid grid-cols-2'>
                <div className='flex flex-col items-start gap-10 mt-5'>
                    <h1 className='text-6xl font-semibold'>Explore the World, One <br /> Country at a Time.</h1>
                    <p className='text-md '>Discover the history, culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need.</p>
                    <button className='text-xl px-4 py-2 border cursor-pointer bg-gray-800 rounded-2xl flex  gap-3 items-center justify-center'>Start Exploring <FaLongArrowAltRight /> </button>
                </div>
                <div>
                    <img src="https://reactjsproj.netlify.app/images/world.png" className='h-100' alt="earth" />
                </div>
            </div>
        </main>
    )
}

export default HeroSection
