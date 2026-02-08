import Report from "../models/report.js";

// Add new report
export const addReport = async (req, res) => {
  try {
    const { patientName, phone, problems, medicine, date } = req.body;

    if (!patientName || !phone || !problems || !medicine || !date) {
      return res.json({ success: false, message: "All fields are required" });
    }

    const newReport = new Report({
      patientName,
      phone,
      problems,
      medicine,
      date,
    });

    await newReport.save();

    res.json({ success: true, message: "Report added successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get report by phone & date
export const getReport = async (req, res) => {
  try {
    const { phone, date } = req.query;

    if (!phone || !date) {
      return res.json({ success: false, message: "Phone and Date are required" });
    }

    // ✅ Fetch single report
    const report = await Report.findOne({ phone, date });

    if (!report) {
      return res.json({ success: false, message: "Report not found" });
    }

    res.json({ success: true, data: report });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
