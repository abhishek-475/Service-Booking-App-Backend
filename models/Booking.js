const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    customerName:{
        type: String,
        required:true
    },
    email:{
        type: String,
        required:true,
        unique: true
    },
    serviceType: {
        type:String,
        enum:['booking','enquiry'],
        default:'enquiry'
    },
    bookingDate :{
        type:Date,
        required: true,
        default: Date.now()
    },
    status:{
        type: String,
        enum:['pending', 'confirmed','rejected'],
        default:'pending'
    },
    amount:{
        type:Number,
        required: true,
        min: 0,
    }
},{timestamps:true})

const Booking = mongoose.model("Booking", bookingSchema)
module.exports = Booking;