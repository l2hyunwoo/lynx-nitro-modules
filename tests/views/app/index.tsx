// The native tests send the screen that they want as a `render` event, and read what this app reports.
import { Component, root, useEffect, useMemo, useState } from '@lynx-js/react'
import type { ReactNode } from '@lynx-js/react'
import { NitroModules } from 'lynx-nitro-modules'
import { PlainProbeComponent } from '../specs/PlainProbe.nitro'
import { ProbeComponent, type ProbeRef } from '../specs/Probe.nitro'
import { Token } from '../specs/Token.nitro'

interface Screen {
  probe?: { label: string; color?: string; token?: string; press?: boolean }
  /**
   * A component that never tells native that it was unmounted. With `retry`, it first sets a color, and then props that
   * cannot be converted. With `twice`, a second element shows it too, as when a list moves a row.
   */
  silent?: { label: string; retry?: boolean; twice?: boolean }
  /** Blocks the JS thread after rendering, in milliseconds. */
  block?: number
  list?: { kind: 'recyclable' | 'plain'; count: number; position?: number }
}

declare module '@lynx-js/types' {
  interface IntrinsicElements {
    'nitro-view': { style?: object; 'nitro-props'?: string | undefined }
  }
}

declare const NativeModules: { ViewTest: { report(message: string): void } }

const report = (kind: string, value: unknown) => NativeModules.ViewTest.report(JSON.stringify([kind, value]))
const fill = { width: '100%', height: '60px' }

function Probe({ label, color, token: name, press = false }: NonNullable<Screen['probe']>) {
  const token = useMemo(() => (name === undefined ? undefined : new Token(name)), [name])
  const onRef = useMemo(() => (view: ProbeRef) => report('ref', view.describe()), [])
  const onPress = useMemo(() => (pressed: string) => report('press', pressed), [])
  return <ProbeComponent style={fill} label={label} color={color} token={token} onPress={press ? onPress : undefined} hybridRef={onRef} />
}

function Silent({ label, retry, twice }: NonNullable<Screen['silent']>) {
  const [props, setProps] = useState<string>()
  useEffect(() => {
    const ViewState = NitroModules.getHybridClass('LynxNitroViewState') as unknown as new (name: string) => { setProps(props: object): string }
    const state = new ViewState('viewtest.Probe')
    if (retry) {
      state.setProps({ label, color: '#ff0000' })
      try {
        state.setProps({ label: 1 })
      } catch (error) {
        report('error', (error as Error).message)
      }
    }
    setProps(state.setProps({ label }))
  }, [])
  return (
    <>
      <nitro-view style={fill} nitro-props={props} />
      {twice && <nitro-view style={fill} nitro-props={props} />}
    </>
  )
}

function List({ kind, count, position }: NonNullable<Screen['list']>) {
  useEffect(() => {
    if (position === undefined) return
    lynx.createSelectorQuery().select('#list').invoke({ method: 'scrollToPosition', params: { position, smooth: false } }).exec()
  }, [position])
  const View = kind === 'plain' ? PlainProbeComponent : ProbeComponent
  return (
    <list id="list" list-type="single" span-count={1} scroll-orientation="vertical" style={{ width: '100%', height: '300px' }}>
      {Array.from({ length: count }, (_, i) => (
        <list-item item-key={`row-${i}`} key={`row-${i}`} reuse-identifier="row" estimated-main-axis-size-px={60}>
          <View style={fill} label={`row ${i}`} />
        </list-item>
      ))}
    </list>
  )
}

class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  componentDidCatch(error: Error) {
    report('error', error.message)
    this.setState({ failed: true })
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function App() {
  const [{ probe, silent, list }, setScreen] = useState<Screen>({})
  useEffect(() => {
    const render = (json: unknown) => {
      const screen = JSON.parse(json as string) as Screen
      setScreen(screen)
      const end = Date.now() + (screen.block ?? 0)
      while (Date.now() < end);
    }
    const emitter = lynx.getJSModule('GlobalEventEmitter')
    emitter.addListener('render', render)
    report('ready', null)
    return () => emitter.removeListener('render', render)
  }, [])
  return (
    <view style={{ width: '100%', height: '100%', backgroundColor: 'white' }}>
      <ErrorBoundary>
        {probe && <Probe {...probe} />}
        {silent && <Silent {...silent} />}
        {list && <List {...list} />}
      </ErrorBoundary>
    </view>
  )
}

root.render(<App />)
