import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
}

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-brand text-white hover:opacity-90'
      : 'border border-gray-300 hover:bg-gray-50'
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${styles} ${className}`}
      {...props}
    />
  )
}
