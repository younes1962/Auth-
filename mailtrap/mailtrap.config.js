//const { MailtrapClient } = require("mailtrap");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

//Create a transporter using SMTP
const transporter = nodemailer.createTransport({
 service: "gmail",
 host: "smtp.gmail.com",
 port: 465,
 secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});
module.exports = { transporter };