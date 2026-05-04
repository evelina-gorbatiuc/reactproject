import { useRef, useImperativeHandle, forwardRef } from 'react'

const MiniPlayer = forwardRef((props, ref) => {
  const audioRef = useRef(null)

  useImperativeHandle(ref, () => ({
    play() { audioRef.current.play() },
    pause() { audioRef.current.pause() },
    stop() { audioRef.current.pause(); audioRef.current.currentTime = 0 }
  }))

  return <audio ref={audioRef} />
})

export default MiniPlayer