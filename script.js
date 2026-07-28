const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Fake OTP store (replace with Firebase/Twilio/SendGrid in production)
let otpStore = {};

app.post("/send-otp", (req, res) => {
  const { email, mobile } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email + mobile] = otp;
  console.log(`OTP for ${email}/${mobile}: ${otp}`);
  res.json({ message: "OTP sent (check console for demo)" });
});

app.post("/verify-otp", (req, res) => {
  const { email, mobile, otp } = req.body;
  if (otpStore[email + mobile] === otp) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// Product search (Amazon + Flipkart APIs required)
app.get("/search", async (req, res) => {
  const query = req.query.q;
  let results = [];

  // Example: Replace with Amazon Product Advertising API
  results.push({ name: "Amazon Demo Product", rating: 4.5, price: 999 });

  // Example: Replace with Flipkart Affiliate API
  results.push({ name: "Flipkart Demo Product", rating: 4.2, price: 899 });

  // Sort by rating
  results.sort((a, b) => b.rating - a.rating);

  res.json(results);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));









