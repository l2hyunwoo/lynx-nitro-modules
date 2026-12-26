import { getHostComponent } from 'react-native-nitro-modules'

// Nitro 0.x passed a function that returns the view's config.
getHostComponent('Skeleton', () => ({ uiViewClassName: 'Skeleton', validAttributes: { speed: true } }))
