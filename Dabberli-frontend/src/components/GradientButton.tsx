import { ButtonHTMLAttributes } from 'react'
import clsx from 'classnames'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'accent' | 'emerald'
}

export default function GradientButton({ className, variant = 'primary', ...props }: Props) {
  const gradient = {
    primary: 'from-primary-from to-primary-to',
    accent: 'from-accent-from to-accent-to',
    emerald: 'from-emerald-from to-emerald-to'
  }[variant]

  return (
    <button
      {...props}
      className={clsx(
        'rounded-2xl px-5 py-2 font-semibold text-white shadow-md bg-gradient-to-r hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-300',
        gradient,
        className
      )}
    />
  )
}