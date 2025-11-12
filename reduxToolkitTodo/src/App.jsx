import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 p-4 rounded-xl'>Learn About redux toolkit</h1>
      <AddTodo/>
      <Todos/>
    </>
  )
}

export default App
