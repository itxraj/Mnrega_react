// jobs/fetchMgnregaData.js
const axios = require('axios');
const MgnregaRecord = require('../models/MgnregaRecord');

async function fetchAndStore() {
  const url = `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?api-key=YOUR_API_KEY&format=json&filters={"district_name":"Patna"}&limit=5`;
  const { data } = await axios.get(url);

  for (const record of data.records) {
    await MgnregaRecord.updateOne(
      { district_name: record.district_name, month: record.month, fin_year: record.fin_year },
      { $set: record },
      { upsert: true }
    );
  }
}