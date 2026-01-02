import React from 'react'
import { IoLocationSharp } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
import { CiMail } from "react-icons/ci";

const Footer = () => {
  return (
    <>
      <div className='flex items-center justify-between border-b-1 bg-gray-900 py-4 px-20'>
        <div className='flex items-center gap-3'>
          <IoLocationSharp className='size-10 text-blue-700' />
          <span>
            <p>Find us</p>
            <p className='opacity-60'>Pune, Maharashtra</p>
          </span>
        </div>
        <div className='flex items-center gap-3'>
          <IoCall className='size-10 text-blue-700' />
          <span>
            <p>Call us us</p>
            <p className='opacity-60'> +91 1234567890</p>
          </span>
        </div>
        <div className='flex items-center gap-3'>
          <CiMail className='size-10 text-blue-700' />
          <span>
            <p>Mail us</p>
            <p className='opacity-60'>nikhilvishwakarma696@gmail.com</p>
          </span>
        </div>
      </div>
      <div className='h-15 bg-gray-900 flex items-center justify-start px-20'>
        <p>Copyright © 2024, All Right Reserved <span className='text-blue-700'>Nikhil</span></p>
      </div>

    </>
  )
}

export default Footer
