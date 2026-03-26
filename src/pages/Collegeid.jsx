import axios from 'axios'
import React from 'react'
import { useLoaderData } from 'react-router-dom'

const Collegeid = () => {

   const data=useLoaderData()

  return (
    <div>
      <h1>{data.name}</h1>
      <h3>{data.city}</h3>
      <h5>{data.type}</h5>
      <p>{data.description}</p>
      <img src={data.img} alt={data.name} />
    </div>
    
  )
}

export default Collegeid

export const collegeidLoader=async({params})=>{
    const res=await fetch(`http://localhost:5005/colleges/${params.id}`)
    return res.json()

}