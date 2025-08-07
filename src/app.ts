import express = require('express')
const app : express.Application = express()
import cors from 'cors'
const port = 5000

app.use(cors())

//parser
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.get('/', (req, res) => {
  res.send('Hello World!')
})

export default app