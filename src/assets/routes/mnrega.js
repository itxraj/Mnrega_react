// routes/mgnrega.js
const express = require('express');
const router = express.Router();
const MgnregaRecord = require('../models/MgnregaRecord');

router.get('/:district', async (req, res) => {
  const records = await MgnregaRecord.find({ district_name: req.params.district }).sort({ month: -1 });
  res.json(records);
});

module.exports = router;