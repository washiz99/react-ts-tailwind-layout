import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  const clickCount = () => {
    setCount((count) => count + 1)
  }

  return (
    <>
      <div className="flex flex-col min-h-screen">
      <Header/>
      <div className='flex-grow'>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className="text-2xl">Vite + React</h1>
      <div className="card">
        <button className="text-white bg-blue-700 rounded-sm" onClick={clickCount}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </div>
      <Footer/>
      </div>
    </>
  )
}

export default App
