import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, htmlContent) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587, // ৪৬৫ এর বদলে ৫৮৭ ব্যবহার করুন
      secure: false, // ৫৮৭ পোর্টের জন্য এটি false হতে হবে
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // এটি কানেকশন রিফিউজড এরর এড়াতে সাহায্য করে
      },
    });

    const mailOptions = {
      from: `"Sabeel Foundation" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully to:", to);
  } catch (error) {
    console.error("Email Error Details:", error);
  }
};
