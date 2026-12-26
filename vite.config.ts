import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'A Forest of Consequences',
      shortName: 'Grove',
      description: 'Keep a small forest alive for twenty seasons.',
      bar: '#206448',
      paper: '#faf9f5',
    }),
  ],
})
