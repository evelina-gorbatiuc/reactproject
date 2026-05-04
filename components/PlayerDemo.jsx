import { useRef, useState } from 'react'
import MiniPlayer from './MiniPlayer'

function PlayerDemo() {
  const playerRef = useRef(null)
  const [status, setStatus] = useState('остановлен')

  return (
    <div>
      <p>Статус: {status}</p>
      <MiniPlayer ref={playerRef} />
      <button onClick={() => { playerRef.current.play(); setStatus('играет') }}>Play</button>
      <button onClick={() => { playerRef.current.pause(); setStatus('пауза') }}>Pause</button>
      <button onClick={() => { playerRef.current.stop(); setStatus('остановлен') }}>Stop</button>
    </div>
  )
}

export default PlayerDemo