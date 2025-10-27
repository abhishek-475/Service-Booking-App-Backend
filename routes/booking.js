const express = require('express')
const {createBooking,updateBooking,deleteBooking, getAllBookings} = require ('../controllers/bookingController')

const router = express.Router()

router.post('/',createBooking);
router.get('/',getAllBookings)
router.put('/',updateBooking);
router.delete('/:id', deleteBooking)

module.exports = router;