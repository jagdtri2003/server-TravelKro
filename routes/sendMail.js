const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Create a transporter object using the default SMTP transport
const transporter = nodemailer.createTransport({
    host:'smtp-relay.brevo.com',
    port:587,
    auth: {
      user: 'heruko.pythonanywhere@gmail.com',  // Your Gmail email address
      pass:process.env.REACT_APP_PASS     // Your Gmail password or app password
    }
  });


  router.post('/',(req,res)=>{
    const mailOptions={
      from:`${req.body.username} <${req.body.userEmail}>`,
      to:req.body.toUserEmail,
      subject:req.body.subject,
      ...req.body.containHtml ? {html:req.body.message} : {text:req.body.message}
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        res.send(error);
    } else {
        res.send(`Email Send to ${req.body.toUserEmail}!!`);
    }
  });
})

module.exports = router;