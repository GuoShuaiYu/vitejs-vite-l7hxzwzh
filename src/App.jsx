import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [form,setForm] = useState({name:"okok",age:18})
  const changeForm = () => {
      setForm({
        ...form,
        name:"不ok"
      })
  }

  return (
    <div>
      <button onClick={()=>setCount(count+1)}>{ count }</button>
      <button onClick={()=>changeForm()}>命令已经{form.name}了，年龄是{form.age}</button>
    </div>
  )
}

export default App
