const Booking = require('../models/Booking');
const Ride = require('../models/Ride');


exports.createBooking = async (req, res) => {
  try {
    const { ride: rideId, passenger, seatsBooked } = req.body;

    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    if (ride.status !== 'active') return res.status(400).json({ success: false, message: 'Ride is not available' });
    if (ride.availableSeats < seatsBooked) {
      return res.status(400).json({ success: false, message: `Only ${ride.availableSeats} seat(s) available` });
    }

    const totalPrice = ride.pricePerSeat * seatsBooked;
    const booking = new Booking({ ride: rideId, passenger, seatsBooked, totalPrice, status: 'confirmed' });
    const savedBooking = await booking.save();

    ride.availableSeats -= seatsBooked;
    if (ride.availableSeats === 0) ride.status = 'full';
    await ride.save();

    const populated = await savedBooking.populate([
      { path: 'ride', select: 'origin destination date time pricePerSeat' },
      { path: 'passenger', select: 'name email phone' },
    ]);

    res.status(201).json({ success: true, message: 'Ride booked successfully!', data: populated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('ride', 'origin destination date time')
      .populate('passenger', 'name email phone')
      .select('-__v')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('ride', 'origin destination date time pricePerSeat driver')
      .populate('passenger', 'name email phone');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('ride', 'origin destination date time')
      .populate('passenger', 'name email phone');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, message: 'Booking updated', data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};


exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    const ride = await Ride.findById(booking.ride);
    if (ride) {
      ride.availableSeats += booking.seatsBooked;
      if (ride.status === 'full') ride.status = 'active';
      await ride.save();
    }

    await booking.deleteOne();
    res.status(200).json({ success: true, message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
