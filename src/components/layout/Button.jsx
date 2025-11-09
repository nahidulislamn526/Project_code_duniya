import React from 'react'

const Button = ({ title, className, onClick }) => {
  return (
    <button onClick={onClick} className={`cursor-pointer ${className}`}>{title}</button>
  )
}



export default Button
