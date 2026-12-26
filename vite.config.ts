import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'Old Wood',
      shortName: 'Grove',
      description: 'Every planting is permanent. Even a tree that dies keeps its square.',
      bar: '#206448',
      paper: '#faf9f5',
    }),
  ],
})
