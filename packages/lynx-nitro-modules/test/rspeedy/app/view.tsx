import { root, useEffect, useState } from '@lynx-js/react'
import { getHostComponent, NitroViewProp } from 'react-native-nitro-modules'

// What Nitrogen generates for a view with these props.
const BadgeComponent = getHostComponent<Record<string, unknown>>('example.Badge', { label: NitroViewProp, onPress: NitroViewProp })

function App() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step < 2) setTimeout(() => setStep(step + 1), 50)
  }, [step])
  return <view>{step < 2 && <BadgeComponent className="badge" label={`step ${step}`} onPress={() => {}} />}</view>
}

root.render(<App />)
