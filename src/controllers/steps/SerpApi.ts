import { getJson } from "serpapi";
import url from 'url';
import { logger } from "../../logger";

// Конфиг
import { yandexConfig, blockedSites, yandexTotalPages } from "../../config/saerchConfig";

// Модели БД
import { getRequest,markAsEmailCollected,markAsLinkCollected } from '../../models/queries/requests';
import { createLink, getFirstMatchedLink,markAsError,markAsDone,checkContactsDone } from '../../models/queries/links';


/* #######################################################
* Сканирование поисковой выдачи Яндекс по ключевому слову
*
################################################### */
export const SerpApi = async () => {
//     try {
		// 1. Получить первую запись с отрицательными статусами готовности ссылок и email-ов
		let requestData = getRequest.get(0,0) as { id: number; request: string; type: number };

		if (!requestData) { return false }

		for (let i = 0; i < yandexTotalPages; i++) {
console.log(i)

			const result = await getJson({...yandexConfig, p: i + 1, text: requestData.request});

			for (let ii = 0; ii < result["organic_results"].length; ii++) {

				const todo = result["organic_results"][ii].link;

				var hostName = url.parse(todo, true);

				if(!blockedSites.includes(hostName?.host || '')){
					try{
						createLink.run(hostName.host, Number(requestData.id), 0, requestData.type);
					}catch(e){
						console.log(123, e)
						
						if(e instanceof Error){
							console.log(493, e.message);
							logger.info(e.message);
						}
					}
				}
			}
		}
		markAsLinkCollected.run(1,Number(requestData.id));
		
		return true
//     } catch (error) {
// 	if(error instanceof Error){
// 		console.log(493, error.message);
// 		logger.info(error.message);
// 	}
// 	   return false
//     }
};







