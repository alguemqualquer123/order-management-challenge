import express from 'express'
import morgan from 'morgan'
import routes from './routes'

const app = express()
app.use(morgan('dev'))
app.use(express.json())
app.use(routes)

import { AppError, BadRequestError, ConflictError, InternalServerError } from './errors/AppError'

app.use((err: any, req: any, res: any, next: any) => {
  let mappedError: any = err

  if (!(err instanceof AppError)) {
    if (err && (err.name === 'MongoServerError' || err.code === 11000)) {                           
      mappedError = new ConflictError('Resource already exists')
    } else if (err && err.name === 'ValidationError') {
      mappedError = new BadRequestError('Validation failed', err.errors)
    } else {
      mappedError = new InternalServerError('Internal Server Error')
    }
    console.error(err)
  }

  const status = mappedError instanceof AppError ? mappedError.status : 500
  const message = mappedError instanceof AppError ? mappedError.message : 'Internal Server Error'
  const payload: any = { message }
  if (mappedError instanceof AppError && mappedError.details) payload.details = mappedError.details
  res.status(status).json(payload)
})

export default app          