import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='py-5 bg-gray-800'>
      <div className='flex  justify-between px-20 items-center'>
        <div className='text-3xl p-3'>
          <NavLink to='/'><h1>World Atlas</h1></NavLink>

        </div>
        <ul className='flex items-center gap-10 text-xl'>
          <NavLink to='/'> <li>Home</li></NavLink>
          <NavLink to='/about'> <li>About</li></NavLink>
          <NavLink to='/country'> <li>Country</li></NavLink>
          <NavLink to='/contact'> <li>Contact</li></NavLink>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
