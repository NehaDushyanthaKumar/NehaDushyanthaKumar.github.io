import { copyFile, mkdir, rm } from 'node:fs/promises'

for (const route of ['research', 'experiences', 'conferences', 'cv', 'contact']) {
  await mkdir(`dist/${route}`, { recursive: true })
  await copyFile('dist/index.html', `dist/${route}/index.html`)
}

await copyFile('dist/index.html', 'dist/404.html')
await rm('dist/portfolio-source.zip', { force: true })
