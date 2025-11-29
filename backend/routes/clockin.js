const express = require('express');
const router = express.Router();
const Office = require('../models/Office');

// Haversine formula – distance in meters
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in metres
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// POST /api/clockin/verify
router.post('/verify', async (req, res) => {
  const { latitude, longitude } = req.body;

  if (!latitude || !longitude) {
    return res.status(400).json({ error: 'Location required' });
  }

  try {
    let office = await Office.findOne();
    if (!office) {
      // Create default office from .env if none exists
      office = await Office.create({
        latitude: parseFloat(process.env.OFFICE_LAT),
        longitude: parseFloat(process.env.OFFICE_LNG),
      });
    }

    const distance = getDistance(
      latitude,
      longitude,
      office.latitude,
      office.longitude
    );

    const inRange = distance <= 100; // 100 meters

    res.json({
      inRange,
      distance: Math.round(distance),
      officeName: office.name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;