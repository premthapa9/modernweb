import React from 'react'

const Navbar = () => {
  return (
    <nav className='fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm'>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 sm:px-6">
 <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
    <div>
        <img src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500" alt="Logo" className="h-8 w-auto" />
    </div>
 </div>
        </div>

    </nav>
  )
}

export default Navbar