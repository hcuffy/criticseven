import { index, route } from '@react-router/dev/routes'
import type { RouteConfig } from '@react-router/dev/routes'

export default [
  index('routes/_index.tsx'),
  route('movies', 'routes/movies.tsx', [route(':movieId', 'routes/movies.$movieId.tsx')]),
  route('users/:username', 'routes/users.$username.tsx'),
  route('auth/verify-code', 'routes/auth.verify-code.tsx')
] satisfies RouteConfig
