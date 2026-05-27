import React, { useState } from 'react'

const Footer = () => {
    const[data,setData] = useState(() => {
        localStorage.getItem('test');
    })
  return (
    <div className='text-blue-50'>Footer</div>
  )
}

export default Footer