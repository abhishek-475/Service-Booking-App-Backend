require('dotenv').config();
const express = require('express');
const cors = require('cors')
require('./connection/db')





const app =express()
app.use(cors())
app.use(express.json())

app.use('/api/bookings',require('./routes/booking'))

const PORT = 5000 || process.env.PORT


app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`);
    
})