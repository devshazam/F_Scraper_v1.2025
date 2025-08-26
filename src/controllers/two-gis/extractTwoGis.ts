
import { extractEmails,extractContactLink } from "../../config/regexConfig";

// Модели БД
import { getRequest,markAsEmailCollected,markAsLinkCollected } from '../../models/queries/requests';
import { createLink, getFirstMatchedLink,markAsError,markAsDone,checkContactsDone } from '../../models/queries/links';
import { createEmail } from '../../models/queries/emails';

// import { Builder, By, Key, until  } from 'selenium-webdriver';
// const driver = new Builder().forBrowser('chrome').build();
import { PrismaClient } from '@prisma/client'
import { isEmails, isSite } from '../../config/regexConfig';

const prisma = new PrismaClient()

/* #######################################################
* №2 Извлечение 
*
#################################################### */
export const extractTwoGis = async (type: number) => {


		while (true) {

				// 2. Получение ссылки 
				const linkData = await prisma.site.findFirst({where: {done: 0}})

				if(!linkData){return false}

	console.log(">>>", linkData);

				let html = '';

				try{
					const response = await fetch(`https://${linkData.url}`);
					html = await response.text();
	console.log(1)
				}catch(e){

					console.log(999, e)
					await prisma.site.delete({where: {id: linkData.id}})
					continue;
				}	    
				
				// 3. Получение email адресов из html текста
				if(!linkData.checkedContacts){
					const contactLink = extractContactLink(html)
					if(contactLink && contactLink[1]){
	console.log(2.2, contactLink[1],2.3);
						try{

							await prisma.site.create({data: {url: linkData.url + contactLink[1], checkedContacts: true, type: linkData.type}})
						}catch(e){
							console.log(12)
						}
					}
					await checkContactsDone.run(Number(linkData.id)) 
					await prisma.site.update({where: {id: linkData.id }, data: {checkedContacts: true}})
				}

				// 4. Извлечение email адресов, удаление дубликатов, создание записей в БазуДанных:
				const emailsArray = extractEmails(html)
	console.log(2)
				const uniqueEmails = [...new Set(emailsArray)] as string[];
	console.log(3, uniqueEmails);
				const limit = uniqueEmails.length > 7 ? 7 : uniqueEmails.length;
				for (let q = 0; q < limit; q++) {
					try{
						await prisma.email.create({data: {email: uniqueEmails[q], type: linkData.type}})

					}catch(e){

						console.log(91)
					}	
				}

				// 5. Пометка о завершении
				await prisma.site.update({where: {id: linkData.id},data: {done: 1} })

			
		}


		return true

};






