import dotenv from 'dotenv';
dotenv.config(); // Load the .env variables
const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
    host: "rbgfinques.com",
    port: 587,
    secure: false, // true for port 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    logger: true,
    debug: true,
    tls: {
        rejectUnauthorized: false,
    },
});

async function registerEmail(email: String, userName: String, token: String) {
    // Construct the email HTML
    console.log("Enviando email de verificación a: %s", email);
    
    const verificationUrl = process.env.BASE_URL + '/verify-email'
    const emailBody = `
        <h1>Hello, ${userName}!</h1>
        <p>Thank you for registering. Please verify your email by clicking the button below:</p>
        <form action="${verificationUrl}" method="POST" style="margin: 0;">
            <input type="hidden" name="token" value="${token}" />
            <button type="submit" 
                    style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border: none; border-radius: 5px; cursor: pointer;">
                Verify Email
            </button>
        </form>
        <p>If the button doesn't work, send a POST request to the URL below with the token in the headers:</p>
        <p>${verificationUrl}</p>
    `;
    try {
        // Send mail with defined transport object
        const info = await transporter.sendMail({
            from: `"Best House Sabadell" <${process.env.EMAIL_USER}>`, // Sender address
            to: email, // Receiver's email
            subject: "Verify Your Email Address", // Subject line
            html: emailBody, // HTML body
        });
        console.log("Verification email sent: %s", info.messageId);
    } catch (error) {
        console.error("Error sending verification email: %s", error);
        throw error;
    }

}

module.exports = {
    registerEmail
}