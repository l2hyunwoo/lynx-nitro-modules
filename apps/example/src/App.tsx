import { useEffect, useState } from '@lynx-js/react'
import './App.css'
import { demos, type Demo } from './demos'

type Result = { state: 'running' | 'done' | 'failed'; text: string }

function DemoRow({ demo }: { demo: Demo }) {
  const [result, setResult] = useState<Result>({ state: 'running', text: '…' })

  function run() {
    setResult({ state: 'running', text: '…' })
    demo
      .run((text) => setResult({ state: 'running', text }))
      .then(
        (text) => setResult({ state: 'done', text }),
        (error: Error) => setResult({ state: 'failed', text: error.message })
      )
  }

  useEffect(run, [])

  return (
    <view className="row" bindtap={run}>
      <text className="title">{demo.title}</text>
      <text className={`result ${result.state}`}>{result.text}</text>
    </view>
  )
}

export function App() {
  return (
    <view className="page">
      <text className="heading">Nitro Modules on Lynx</text>
      <text className="hint">Tap a row to run it again. The last one fails on purpose.</text>
      {demos.map((demo) => (
        <DemoRow key={demo.title} demo={demo} />
      ))}
    </view>
  )
}
