import React from 'react'
import countryData from '../api/countryData.json'


const About = () => {
  const { id, country, capital, population, interesting_fact } = countryData



  return (
    <main className='w-full px-25 '>
      <div className=' flex items-center text-center text-4xl font-semibold mt-10 justify-center'>
        <h1>Here are the Interesting Facts <br />
          we’re proud of</h1>
      </div>

      <ul className='  grid grid-cols-3  gap-5 py-10 px-20'>
        {

          countryData.map((data) => {
            const { id, country, capital, population, interesting_fact } = countryData

            return <li key={data.id}>
              <div className='w-85 rounded-3xl border p-4 hover:border-2'>
                <h1 className='text-2xl font-semibold mb-2'>{data.country} </h1>
                <p><span className='text-gray-400'>Capital:</span>{data.capital}</p>
                <p><span className='text-gray-400'>Population:</span>{data.population} </p>
                <p><span className='text-gray-400'>Interesting Fact:</span>{data.interesting_fact} </p>
              </div>
            </li>
          })
        }
      </ul>
    </main>
  )
}

export default About
