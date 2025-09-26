import { useState } from 'react'
import reactLogo from '../assets/react.svg'


export default function Home() {
  const [count, setCount] = useState(0)

  const clickCount = () => {
    setCount((count) => count + 1)
  }

  return (
    <>
    <div className="p-6">
      <h1 className="text-2xl font-bold">Home Page</h1>
      <p>ここがホーム画面です。</p>
    </div>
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
      </>
  );
}
