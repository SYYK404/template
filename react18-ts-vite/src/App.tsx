import { useState } from 'react'
import './styles/app.css'

interface IProps {}

function App(_: IProps) {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>React 18 + TypeScript + Vite</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default App
