require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const hemet = require('helmet')

const app = express()


app.use(express.json())
app.use(morgan('dev'))
app.use(cors());
app.use(hemet());

app.get('/', (req,res)=>{
    res.json({message: 'morpho is live'})
})



module.exports = app