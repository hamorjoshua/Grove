import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'A Forest of Consequences',
      shortName: 'Grove',
      description: 'Keep a small forest alive for twenty seasons.',
      bar: '#22593f',
      paper: '#f1f2df',
    }),
  ],
})
