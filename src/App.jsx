import React, { useState,useEffect } from 'react'
import SearchBox from './components/SearchBox'
import Content from './components/Content'
import { apiKey,apiUrl } from './components/api'
import axios from 'axios'
const App = () => {
    const [data,setData]=useState();

    const fetchData=async(query='yangon')=>{
       try{
         const res=await axios.get(`${apiUrl}weather?q=${query}&appid=${apiKey}`)
        setData(res.data)
        console.log("data",res.data)
       }catch(error){
        console.log("error",error);
        
       }
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div className='w-full '>
     <div className='flex flex-col jsutify-center items-center shadow-lg mt-8 w-1/2  mx-auto bg-yellow-300 rounded-lg '>
      <SearchBox fetchData={fetchData}/>
      <Content data={data}/>
    </div>
    </div>
   
  )
}

export default App
