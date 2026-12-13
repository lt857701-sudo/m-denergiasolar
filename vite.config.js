import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    strictPort: true,
    allowedHosts: [
      '4173-inhifsj6io4d3mikectom-e1b2694b.us5.manus.computer',
      '4173-i286wyio6tr6u6onfb94r-26bbfde3.us5.manus.computer',
      '5173-iiieic751cf7vjt0tlfo0-6a53419c.us5.manus.computer'
    ],
    proxy: {
      '/api/pvgis': {
        target: 'https://re.jrc.ec.europa.eu',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api\/pvgis/, ''),
        headers: {
          accept: 'application/json',
          'user-agent': 'mdsolar-solar-calculator/1.0'
        },
        configure: proxy => {
          proxy.on('proxyReq', proxyReq => proxyReq.removeHeader('origin'))
        }
      }
    }
  }
})
