
import React from 'react'
import './Button.css'

const Button = ({ 
  onClick, 
  children, 
  className = '', 
  disabled = false 
}) => {

  const handleClick = (event) => {
    event.preventDefault()
    
    if (!disabled && onClick) {
      onClick(event)
    }
  }

  return (
    <button
      className={`button ${className} ${disabled ? 'button--disabled' : ''}`}
      onClick={handleClick}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  )
}

export default Button
