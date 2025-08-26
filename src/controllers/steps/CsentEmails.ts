import { logger } from "../../logger";

// Модели БД
import { getAllEmails, markAsSent } from '../../models/queries/emails';

import { sendOfferToEmail} from '../../mail/mail';
import SendOrderMail from '../../mail/nodemailer/mail';
import { emailConfig } from '../../config/variables/emailConfig';

import config from '../../config/envConfig';

import { PrismaClient } from '@prisma/client'
import { isEmails, isSite } from '../../config/regexConfig';

const prisma = new PrismaClient()
/* #######################################################
* 1. Получение 90 (or limit) email и отправка на них писем согласно их типу
*
#################################################### */
export const sentEmails = async () => {


	function timeout(ms: number) {
		return new Promise(resolve => setTimeout(resolve, ms));
	 }

	// for (let i = 0; i < config.resendApiKey.length; i++) {

		// const emails = getAllEmails.all(emailConfig.repeat, emailConfig.limitPerDayResend) as { email: string; id: number, type: number }[];

		const emails = await prisma.email.findMany({where: {done: 0}, take: emailConfig.limitPerDayResend, })

console.log(52, config.resendApiKey[0][0]);
		
		for (let ii = 0; ii < emails.length; ii++) {
			const { email, id  } = emails[ii];
			await timeout(500);

				const info = await sendOfferToEmail(config.resendApiKey[0][0], config.resendApiKey[0][1],email,1) as any;
				if(info?.data){
					const enailD = await prisma.email.update({where:{id }, data: {done: 1}})
					console.log('>>>', enailD);
				}

			// TODO
		}	

	// 	console.log(emails.length);
	// }





	// await sendNotification(`Отправлено ${emails.length} писем!`)

	// 2. Тестирование на моей почте
	// const email = "devshazam@gmail.com";
	// const r = await sendOfferToEmail(config.resendApiKey[0][0], config.resendApiKey[0][1],email,1);


	return true

};

