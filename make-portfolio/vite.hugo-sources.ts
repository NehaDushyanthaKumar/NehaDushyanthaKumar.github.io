import { resolve } from 'node:path'
import { searchForWorkspaceRoot } from 'vite'

// Permit development requests only for the app and the shared Hugo content
// imported by the portfolio, not the entire parent repository.
export const hugoSourceFiles = [
  searchForWorkspaceRoot(__dirname),
  resolve(__dirname, '../content'),
  resolve(__dirname, '../static/images/gems-logo2.png'),
  resolve(__dirname, '../static/images/eres-2025.jpeg'),
]
