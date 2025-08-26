import { getJson } from "serpapi";
import url from 'url';
import { logger } from "../../logger";

// Конфиг

import { yandexConfig, blockedSites, yandexTotalPages } from "../../config/saerchConfig";
import { extractEmails,extractContactLink } from "../../config/regexConfig";

// Модели БД
import { getRequest,markAsEmailCollected,markAsLinkCollected } from '../../models/queries/requests';
import { createLink, getFirstMatchedLink,markAsError,markAsDone,checkContactsDone } from '../../models/queries/links';
import { createEmail } from '../../models/queries/emails';



/* #######################################################
* №2 Извлечение 
*
#################################################### */
export const extractAllEmails = async () => {
//     try {
		// 1. Получение массива объектов - 
		const requestData = getRequest.get(1,0) as { id: number; request: string; type: number };		
		if(!requestData){return false}


		let iterator = true;

		while (iterator) {

			// 2. Получение ссылки 
			const linkData = await getFirstMatchedLink.get(Number(requestData.id)) as { id: number; link: string; check_contacts: number; done: number; error: number; type: number; request_id: number };
			if(!linkData){return false}

console.log(1, "linkData", linkData);

			let html = '';

			try{
				const response = await fetch(`https://${linkData.link}`);
				html = await response.text();

			}catch(e){

				// Сделать пометку об ошибке при ошибке со стороны
				await markAsError.run(1, Number(requestData.id)) 
				console.log(93, e)
			}	    
			
			// 3. Получение email адресов из html текста
			if(linkData.check_contacts == 0){
				const contactLink = extractContactLink(html)
				if(contactLink && contactLink[1]){
console.log(2.2, contactLink[1],2.3);
					await createLink.run(linkData.link + contactLink[1], Number(requestData.id), 1, requestData.type);
				}
				await checkContactsDone.run(Number(linkData.id)) 
			}

			// 4. Извлечение email адресов, удаление дубликатов, создание записей в БазуДанных:
			const emailsArray = extractEmails(html)
			const uniqueEmails = [...new Set(emailsArray)] as string[];
console.log(3, uniqueEmails);
			const limit = uniqueEmails.length > 7 ? 7 : uniqueEmails.length;
			for (let q = 0; q < limit; q++) {
				await createEmail.run(uniqueEmails[q], linkData.id ,linkData.type);
			}

			// 5. Пометка о завершении
			markAsDone.run(1, Number(linkData.id))

			iterator = !!getFirstMatchedLink.get(Number(requestData.id));
			
		}
		await markAsEmailCollected.run(Number(requestData.id));

		return true
//     } catch (error) {
// 	if(error instanceof Error){
// 		console.log(493, error.message);
// 		logger.info(error.message);
// 	}
// 	   return false
//     }
};






