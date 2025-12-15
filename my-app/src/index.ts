import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import userRoutes from './user/index.js'
import roleRoutes from './user/index.js'
import db from './db/index.js'

const app = new Hono()

app.route('/api/user',userRoutes)
app.route('/api/user',roleRoutes)


serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
