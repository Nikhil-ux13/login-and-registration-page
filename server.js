const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
let otpStorage = {};
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "youremail@gmail.com",
    pass: "your-app-password"
  }
});
app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStorage[email] = otp;
  try {
    await transporter.sendMail({
      from: '"UBUY Technologies" <youremail@gmail.com>',
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP for UBUY Technologies is: ${otp}. It will expire in 5 minutes.`
    });
    console.log(`OTP sent to ${email}: ${otp}`);
    res.json({ success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (otpStorage[email] === otp) {
    delete otpStorage[email];
    return res.json({ success: true, message: "OTP verified!" });
  } else {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }
});
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
