import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command, mode, isPreview }) => {
  const stakeholderPreview = command === 'serve' && !isPreview && mode === 'stakeholder'

  return {
    plugins: [react()],
    // Draft copy is a compile-time branch and is excluded from every build.
    define: { __STAKEHOLDER_PREVIEW__: JSON.stringify(stakeholderPreview) },
    server: stakeholderPreview ? { host: '127.0.0.1' } : undefined,
  }
})
