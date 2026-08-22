import { useState } from 'react'
import './styles/app.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>React 19 + TypeScript + Webpack</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
      </div>
      <p className="read-the-docs">Compatibility-maintained Webpack template</p>
    </div>
  )
}

export default App
