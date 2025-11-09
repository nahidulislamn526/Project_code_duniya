import React from 'react'

const Achievement_cards = ({ achievement }) => {
  return (
    <div className='mt-8 md:mt-[65px]'>
       <img className='mx-auto' src={achievement.Image} alt="" />
    </div>
  )
}

export default Achievement_cards
