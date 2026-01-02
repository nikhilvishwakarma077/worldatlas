import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postApi'
import { NavLink } from 'react-router-dom'

const Country = () => {

  const [isPending, startTransition] = useTransition()
  const [countries, setCountries] = useState([])
  const [search, setsearch] = useState("")
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData()
      setCountries(res.data)
      // console.log(res.data)
    })

  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    setsearch(e.target.value)
  }

  const handleFilter = (e) => {
    e.preventDefault()
    setFilter(e.target.value)
  }

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase())
    } else {
      return countries
    }
  }

  const sortCountries = (value) => {
    const sortCountry = [...countries].sort((a, b) => {
      return value === "Asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common)
    })
    setCountries(sortCountry)
  }

  const searhByContinent = (country) => {
    if (filter === "All") return country
    return country.region === filter
  }

  const filterCountries = countries.filter((country) => searchCountry(country) && searhByContinent(country))

  if (isPending) return <h1 className='text-3xl font-semibold m-10 px-20'>Loading...</h1>

  return (
    <section className=''>

      <div className='flex items-center justify-evenly'>
        <div>
          <input type="text" placeholder='search'
            value={search}
            onChange={handleSearch}
            className='text-md border rounded px-3 py-1' />

        </div>
        <button className='border rounded-2xl my-4 px-3 py-2'
          onClick={() => { sortCountries("Asc") }}
        >Asc</button>
        <button className='border rounded-2xl my-4 px-3 py-2'
          onClick={() => { sortCountries("Dsc") }}
        >Dsc</button>
        <select name="conitents" className='border px-5 py-2 rounded-2xl ' value={filter}
          onChange={handleFilter}
        >
          <option value="All" className='text-white bg-black' >All</option>
          <option value="Africa" className='text-white bg-black'>Africa</option>
          <option value="Asia" className='text-white bg-black'>Asia</option>
          <option value="Europe" className='text-white bg-black'>Europe</option>
          <option value="Oceania" className='text-white bg-black'>Oceania</option>
        </select>
      </div>

      <ul className='grid grid-cols-4 gap-5 px-25 my-10'>
        {
          filterCountries.map((country) => {
            return <li key={country.flags.png}>
              <div className='w-70  border rounded-2xl hover:bg-gray-900 p-5'>

                <img src={country.flags.png} className='h-40' alt="" />
                <h1 className='text-2xl font-semibold my-3'>{country.name.common.length > 10 ? country.name.common.slice(0, 10) + "..." : country.name.common}</h1>
                <p><span className='text-gray-500'>Population:</span>{country.population} </p>
                <p><span className='text-gray-500'>Region:</span>{country.region}</p>
                <p><span className='text-gray-500'>Capital:</span>{country.capital} </p>
                <NavLink to={`/country/${country.name.common}`}>
                  <button className='border  hover:bg-gray-800 cursor-pointer rounded-2xl mt-4 px-3 py-2'>Read More</button>
                </NavLink>
              </div>
            </li>
          })
        }

      </ul>
    </section>
  )
}

export default Country
