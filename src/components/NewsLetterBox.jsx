import React from 'react'

const NewsLetterBox = () => {
    const OnSubmitHandler = (event)=>{
        event.preventDefault()
    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
        <p className="text-gray-400 mt-3">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quibusdam veritatis suscipit reprehenderit, 
        </p>
        <form className='w-full sm:w-1/2 flex items-center  gap-3 mx-auto border my-6 pl-3'>
            <input className='w-full sm:flex-1 outline-none' required type="email"  placeholder='Enter yout email'/>
            <button onSubmit={OnSubmitHandler} type='submit' className='bg-black text-white text-xs px-10 py-4'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox