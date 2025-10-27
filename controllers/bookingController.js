const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    try {
        const { customerName, email, serviceType, bookingDate, status, amount } = req.body;

        if (!customerName || !email || !serviceType || !bookingDate || !status || !amount) {
            return res.status(400).json("Invalid Data");
        }

        const booking = await Booking.create({
            customerName,
            email,
            serviceType,
            bookingDate,
            status,
            amount
        });

        res.status(201).json(booking);
    } catch (err) {
        console.error(err);
        res.status(500).json("Server Error");
    }
};

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();
        return res.status(200).json(bookings);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateBooking = async (req, res) => {
    try {
        const { email, status, amount } = req.body;

        const existingBooking = await Booking.findOne({ email });

        if (!existingBooking) {
            return res.status(404).json("Booking not found");
        }

        if (status) existingBooking.status = status;
        if (amount !== undefined) existingBooking.amount = amount;

        await existingBooking.save();
        res.status(200).json("Booking Updated");
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedBooking = await Booking.findByIdAndDelete(id);

        if (!deletedBooking) {
            return res.status(404).json("Booking not found");
        }

        res.status(200).json("Booking deleted successfully");
    } catch (err) {
        res.status(500).json(err);
    }
};
