const nodemailer = require('nodemailer');

// Email credentials (replace with valid credentials)
const {EMAIL_USER} = require("../secrets.js");
const {EMAIL_PASS} = require("../secrets.js");

// Function to send email
async function sendMail(str, data) {
  // Configure transporter object
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587, // Use 587 for secure email submission
    secure: false, // Use true for port 465
    auth: {
      user: EMAIL_USER, // Sender's email
      pass: EMAIL_PASS, // Sender's app password
    },
  });

  // Define email content
  let Osubject, Ohtml;

  if (str === "signup") {
    Osubject = `Welcome to FoodApp, ${data.name}!`;
    Ohtml = `
      <h1>Thank You for Signing Up!</h1>
      <p>Welcome, ${data.name}! We're glad to have you at FoodApp.</p>
      <p>Your registered email: ${data.email}</p>
    `;
  } else if (str === "resetpassword") {
    Osubject = "Password Reset Request";
    Ohtml = `
      <h1>Password Reset</h1>
      <p>Click the link below to reset your password:</p>
      <a href="${data.resetPasswordLink}">Reset Password</a>
    `;
  } else {
    throw new Error("Invalid email type");
  }

  // Send email
  let info = await transporter.sendMail({
    from: `"FoodApp 🍱" <${EMAIL_USER}>`,
    to: data.email,
    subject: Osubject,
    html: Ohtml,
  });

  console.log(`Email sent: ${info.messageId}`);
  return info;
}

module.exports = { sendMail };


