import 'dotenv/config'
import app from './app'
import { connectDB } from './db'

const port = process.env.PORT ?? 3000   

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
  })
}).catch((err) => { console.error('DB connection failed', err); process.exit(1) })  