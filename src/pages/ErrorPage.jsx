import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const ErrorPage = () => {

  const error = useRouteError()
  return (
    <div className='m-20 flex flex-col gap-5'>
      <h1 className='text-4xl font-bold '>Url not found please check!!</h1>
      {error && <p>{error.data}</p>}
      <NavLink to='/'>
        <button className='text-2xl px-4 py-2 border rounded-2xl '>Go to Home</button>
      </NavLink>
    </div>
  )
}

export default ErrorPage
