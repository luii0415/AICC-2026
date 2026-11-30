import { useState } from 'react'
import Button from '@/components/Button'

export default function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">AICC 2026 Prototype</h1>
      <p className="text-gray-600">
        <code>src/pages/HomePage.tsx</code> 를 수정하면 바로 반영됩니다.
      </p>
      <Button onClick={() => setCount((c) => c + 1)}>clicked {count}</Button>
    </section>
  )
}
