// Added based on conversation requirement
import { PropsWithChildren } from 'react'
import clsx from 'classnames'

type Props = PropsWithChildren<{
  open: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg'
}>

export default function Modal({ open, onClose, title, size = 'md', children }: Props) {
  if (!open) return null
  const sizeClass = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' }[size]
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className={clsx('card relative mx-4 w-full', sizeClass)}>
        {title && <h3 className="mb-3 text-lg font-semibold">{title}</h3>}
        {children}
      </div>
    </div>
  )
}