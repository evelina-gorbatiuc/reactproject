import { useRef } from 'react'

function SilentCounter() {
  const countRef = useRef(0)
  const divRef = useRef(null)

  function increment() {
    countRef.current += 1
    divRef.current.textContent = countRef.current
  }

  function reset() {
    countRef.current = 0
    divRef.current.textContent = 0
  }

  return (
    <div>
      <div ref={divRef}>0</div>
      <button onClick={increment}>+1</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default SilentCounter