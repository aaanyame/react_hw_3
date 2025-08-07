import React from 'react'
import './Input.css'

const Input = ({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  className = '',
  disabled = false
}) => {
  const handleChange = (event) => {
    const newValue = event.target.value
    if (onChange) {
      onChange(newValue)
    }
  }

  const handleFocus = (event) => {
    event.target.classList.add('input--focused')
  }
  const handleBlur = (event) => {
    event.target.classList.remove('input--focused')
  }

  return (
    <div className={`input-container ${className}`}>
      {/* Поле ввода */}
      <input
        className={`input ${disabled ? 'input--disabled' : ''}`}
        type={type}
        value={value}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
      />
      
      {/* Индикатор состояния поля (показывает, заполнено ли поле) */}
      <div className={`input-status ${value ? 'input-status--filled' : 'input-status--empty'}`}>
        {value ? '✓ Поле заполнено' : 'ⓘ Поле пустое'}
      </div>
    </div>
  )
}

export default Input
