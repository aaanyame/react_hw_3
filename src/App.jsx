import { useState } from 'react'
import Button from './components/button'
import Input from './components/input'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')
  const handleClearInput = () => {
    setInputValue('')
  }
  const handleInputChange = (newValue) => {
    setInputValue(newValue)
  }

  return (
    <div className="app">
      {/* Заголовок приложения */}
      <h1 className="app__title">
        Лабораторная работа: React компоненты
      </h1>
      
      {/* Описание задания */}
      <p className="app__description">
        Демонстрация связывания кнопки и поля ввода в React
      </p>

      {/* Контейнер для компонентов */}
      <div className="app__components">
        
        <Input 
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Введите текст здесь..."
        />

        
        <Button onClick={handleClearInput}>
          Очистить поле
        </Button>
      </div>

      {/* Отображение текущего значения поля (для демонстрации) */}
      <div className="app__status">
        <p>
          <strong>Текущее значение поля:</strong> 
          {inputValue ? `"${inputValue}"` : 'поле пустое'}
        </p>
      </div>
    </div>
  )
}

export default App
