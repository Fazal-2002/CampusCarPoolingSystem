const Ride = require('../models/Ride');

exports.createRide = async (req, res) => {
  try {
    const ride = new Ride(req.body);
    const savedRide = await ride.save();
    const populated = await savedRide.populate('driver', 'name email phone');
    res.status(201).json({ success: true, message: 'Ride posted successfully', data: populated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getAllRides = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.origin) filter.origin = { $regex: req.query.origin, $options: 'i' };
    if (req.query.destination) filter.destination = { $regex: req.query.destination, $options: 'i' };
    if (req.query.date) filter.date = req.query.date;

    const rides = await Ride.find(filter).populate('driver', 'name email phone vehicleDetails').select('-__v').sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: rides.length, data: rides });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRideById = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id).populate('driver', 'name email phone vehicleDetails').select('-__v');
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    res.status(200).json({ success: true, data: ride });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateRide = async (req, res) => {
  try {
    const ride = await Ride.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('driver', 'name email phone');
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    res.status(200).json({ success: true, message: 'Ride updated successfully', data: ride });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteRide = async (req, res) => {
  try {
    const ride = await Ride.findByIdAndDelete(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: 'Ride not found' });
    res.status(200).json({ success: true, message: 'Ride deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
