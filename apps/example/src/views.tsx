import { root, useCallback, useRef, useState } from '@lynx-js/react'
import { BadgeComponent, type BadgeRef } from 'lynx-nitro-example-view'
import './App.css'

const COLORS = ['#ffd54f', '#81c784', undefined]

function Views() {
  const badge = useRef<BadgeRef | null>(null)
  const setBadge = useCallback((view: BadgeRef) => void (badge.current = view), [])
  const [presses, setPresses] = useState(0)
  const [color, setColor] = useState(0)
  const [isShown, setShown] = useState(true)

  return (
    <view className="page">
      <text className="heading">Native views on Lynx</text>
      <text className="hint">The buttons are Nitro views. The rows below change the first one.</text>
      {isShown && (
        <BadgeComponent
          className="badge"
          label="Presses"
          {...(COLORS[color] && { color: COLORS[color] })}
          onPress={setPresses}
          hybridRef={setBadge}
        />
      )}
      <view className="row" bindtap={() => setColor((color + 1) % COLORS.length)}>
        <text className="title">Change the color prop</text>
        <text className="result">{COLORS[color] ?? 'removed'}</text>
      </view>
      <view className="row" bindtap={() => badge.current?.reset()}>
        <text className="title">Call reset() on the view</text>
        <text className="result">{`last count from onPress: ${presses}`}</text>
      </view>
      <view className="row" bindtap={() => setShown(!isShown)}>
        <text className="title">{isShown ? 'Unmount the view' : 'Mount the view'}</text>
      </view>
      <list className="list" list-type="single" span-count={1} scroll-orientation="vertical">
        {Array.from({ length: 50 }, (_, i) => (
          <list-item item-key={`${i}`} key={i} reuse-identifier="badge" estimated-main-axis-size-px={64}>
            <BadgeComponent className="badge" label={`Row ${i + 1}`} color={i % 2 ? '#90caf9' : '#e3f2fd'} />
          </list-item>
        ))}
      </list>
    </view>
  )
}

root.render(<Views />)

if (import.meta.webpackHot) import.meta.webpackHot.accept()
