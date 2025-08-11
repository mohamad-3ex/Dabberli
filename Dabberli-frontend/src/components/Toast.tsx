// Added based on conversation requirement
import { useEffect, useState } from 'react'

export default function Toast({ message, duration = 3000 }: { message: string; duration?: number }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => setVisible(false), duration)
    return () => clearTimeout(id)
  }, [duration])

  if (!visible) return null
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-xl bg-black/80 px-4 py-2 text-white shadow-lg">
      {message}
    </div>
  )
}