// models/MgnregaRecord.js
const mongoose = require('mongoose');

const MgnregaRecordSchema = new mongoose.Schema({
  district_name: String,
  month: String,
  fin_year: String,
  Average_Wage_rate_per_day_per_person: Number,
  Average_days_of_employment_provided_per_Household: Number,
  Total_Households_Worked: Number,
  Total_Individuals_Worked: Number,
  Total_Exp: Number,
  Number_of_Completed_Works: Number,
  Number_of_Ongoing_Works: Number,
  Total_No_of_Active_Job_Cards: Number,
  Total_No_of_HHs_completed_100_Days_of_Wage_Employment: Number,
  fetched_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MgnregaRecord', MgnregaRecordSchema);