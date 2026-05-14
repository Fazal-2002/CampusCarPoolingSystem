const express = require('express');
const router = express.Router();
const {
  createRide,
  getAllRides,
  getRideById,
  updateRide,
  deleteRide,
} = require('../controllers/rideController');

router.route('/').post(createRide).get(getAllRides);

router.route('/:id').get(getRideById).put(updateRide).delete(deleteRide);

module.exports = router;
