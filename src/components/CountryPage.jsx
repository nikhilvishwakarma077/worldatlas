import React, { useEffect, useState, useTransition } from 'react'

import { NavLink, useParams } from 'react-router-dom'
import { getCountryIndData } from '../api/postApi';

const CountryPage = () => {
  const params = useParams()


  const [isPending, startTransition] = useTransition()
  const [country, setcountry] = useState()
  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryIndData(params.id)
      if (res.status === 200) {

        setcountry(res.data[0])

      }

    })
  }, [])

  if (isPending) return <h1 className='text-3xl font-semibold m-10 px-20'>Loading...</h1>


  return (

    <section className='w-full h-124 border grid grid-cols-2 py-10'>
      {
        country && (
          <>
            <div className='flex items-center justify-center'>
              <img src={country.flags.png} className='h-50 mt-5' alt="" />
            </div>
            <div className='flex flex-col items-start justify-center gap-3 pl-5'>
              <h1 className='text-4xl font-semibold my-3'> {country.name.official}</h1>
              <p><span className='text-gray-500'>Population:</span> {country.population}</p>
              <p><span className='text-gray-500'>Region:</span> {country.region} </p>
              <p><span className='text-gray-500'>Sub Region:</span> {country.subregion} </p>
              <p><span className='text-gray-500'>Capital:</span> {country.capital}</p>
              <p><span className='text-gray-500'>Top Level Domain:</span> {country.tld[0]}  </p>
              {/* <p><span>Currencies:</span> {country.currencies.JMD.name} <span>({country.currencies.JMD.symbol}) </span></p> */}
              {/* <p><span>Languages:</span> {country.languages.eng} </p> */}
            </div>
            <div className='flex items-center justify-center'>
              <NavLink to={`/country`}>
                <button className='border-2 hover:bg-gray-900 cursor-pointer rounded-2xl mt-4 px-5 py-2'>Go Back</button>
              </NavLink>
            </div>

          </>
        )
      }

    </section>
  )
}

export default CountryPage
