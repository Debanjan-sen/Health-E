import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  problems: { type: String, required: true },
  medicine: { type: String, required: true },
  date: { type: String, required: true }, // store in YYYY-MM-DD format
});

const Report = mongoose.model("Report", reportSchema);

export default Report;
