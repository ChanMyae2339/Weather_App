import React from 'react'
import { useState } from 'react'

const SearchBox = ({fetchData}) => {
    const [searchData,setSearchData]=useState('');
  return (
    <div className='p-3 '>
<input type="text" value={searchData} onChange={(e)=>setSearchData(e.target.value)}className='rounded-lg border border-red-100 mr-2 p-2' placeholder='Search country or city' />
<button className='bg-blue-100 rounded lg p-2' onClick={()=>{fetchData(searchData),setSearchData('')}}>Search</button>
    </div>
  )
}

export default SearchBox
