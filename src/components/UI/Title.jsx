import React from 'react'

const Title = ({main_title,sub_title}) => {
  return (
    <div className='text-center'>
    <h2 className='font-bold text-3xl md:text-4xl text-black'>{main_title}</h2>
    <p className=' text-lg md:text-xl font-medium text-black mt-[15px]'>{sub_title}</p>
    
    </div>
  )
}

export default Title
