import config from "../../config/envConfig";
import nodemailer from 'nodemailer';
import {aTypeHtmlString} from "../html-mail/aType";

export default async function SendOrderMail(email: string) {
	
	let transporter = nodemailer.createTransport({
		service: 'gmail',
		auth: { user: 'devshazam@gmail.com', pass: config.NodeMailerGooglePassword }
	});

	let mailOptions = {
		from: 'devshazam@gmail.com',
		to: email,
		subject: `${email} | Конструктор Калькуляторов для сайта`,
		text: `${email} | Конструктор Калькуляторов для сайта`,
		html: aTypeHtmlString[0],
	};

	let sendResult = true;
	
	transporter.sendMail(mailOptions, function(error: any, info: any){
		if (error) {
			console.log(error);
			sendResult = false;
		} else {
			console.log('Email sent: ' + info.response);
		}
	});

  return sendResult;
}