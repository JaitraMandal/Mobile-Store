const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use SSL
  auth: {
    user: 'jaitramandal19@gmail.com',
    pass: 'llyljyxhclhdmkow',
  }
});

exports.SendMail = async (req, res) => {
  try{
    let firstName = req.body.firstName;
    let secondName = req.body.secondName;
    let useremail = req.body.email;
    let description = req.body.description;

    let ticketnumber = Math.random() * (99999 - 10000) + 10000;

    if(useremail.length !== 0){
      const mailOptions = {
        from: 'jaitramandal19@gmail.com',
        to: useremail,
        subject: `Ticket number ${ticketnumber} has been successfully generated.`,
        text: `Hey ${firstName}! 

              We hear you. Rest assured we are looking into your issue! 
                
              Have a good one!
              
              Warm regards.`
      };

      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          console.log(error);
        } else {
          console.log('Email sent: ' + info.response);
        }
      });
    }    
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

