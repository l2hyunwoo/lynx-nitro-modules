import { Calculator, Greeter } from 'lynx-nitro-example-module'

export interface Demo {
  title: string
  /** Resolves with the text to show. `onProgress` replaces the text while the demo runs. */
  run(onProgress: (text: string) => void): Promise<string>
}

export const demos: Demo[] = [
  {
    title: 'Synchronous call (C++)',
    run: async () => `5 + 13 = ${new Calculator().add(5, 13)}`,
  },
  {
    title: 'Synchronous call (Swift or Kotlin)',
    run: async () => new Greeter().greet('Lynx'),
  },
  {
    title: 'Promise',
    run: async () => `sum = ${await new Calculator().sum([1, 2, 3, 4])}`,
  },
  {
    title: 'Callback',
    run: async (onProgress) => {
      const ticks: number[] = []
      await new Calculator().countDown(3, (remaining) => {
        ticks.push(remaining)
        onProgress(ticks.join(', '))
      })
      return `${ticks.join(', ')}, done`
    },
  },
  {
    title: 'Error',
    run: async () => `1 / 0 = ${new Calculator().divide(1, 0)}`,
  },
]
