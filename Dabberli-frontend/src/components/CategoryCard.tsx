// Added based on conversation requirement
import { PropsWithChildren } from 'react'

export default function CategoryCard({ children }: PropsWithChildren) {
  return <div className="card">{children}</div>
}