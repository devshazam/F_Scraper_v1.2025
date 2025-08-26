import { Request, Response, NextFunction } from 'express';

import { createRequest } from '../models/queries/requests';
import { createLink } from '../models/queries/links';

import { initArray } from '../config/variables/AinitConfig';


import { SerpApi } from "./steps/SerpApi";
import { extractAllEmails } from "./steps/BextractAllEmails";
import { sentEmails } from "./steps/CsentEmails";
import { getOrganicData } from "./steps/UniRest";
import { openWebsite , emailsExtract} from "./two-gis/Selenium";
import { extractTwoGis} from "./two-gis/extractTwoGis";
import { twoGisAr } from '../config/variables/TwoGis';


/* #######################################################
* 1. Инициализация запросов
*	/api/init
#################################################### */
export const init = async (req: Request, res: Response, next: NextFunction) => {
	try {
		console.log(7, 'Started!');

		// ⛔⛔ Второй аргумент это тип письма
		const result = createRequest.run(initArray[1], initArray[0]);
		//  createLink.run('goldprint34.ru', 1,0 ,1);
	  
		console.log(7, 'Finished!');

		 res.json({ success: 'success!' });
	} catch (error) {
		 next(error);
	}
 };


/* #######################################################
* 1. Получение ссылок из поисковой выдачи по запросу
* 2. Создание ссылок в БД 
*	/api/search
#################################################### */
export const getSearchResultsMethod = async (req: Request, res: Response, next: NextFunction) => {
	try {
		 console.log(7, 'Started!');

		 // 1. Сканирование поисковой выдачи Яндекс по ключевому слову
		 const aStep = await SerpApi();
		 if(!aStep){res.json({ success: 'error!' });}
 
		 console.log(7, 'Finished!');
		 res.json({ success: 'success!' });
	} catch (error) {
		 next(error);
	}
 };


/* #######################################################
* 1. Извлечение email-ов из сайтов
* 2. Создание email-ов в БД
* /api/extract
*
#################################################### */
export const extractAllEmailsMethod = async (req: Request, res: Response, next: NextFunction) => {
    try {
		console.log(7, 'Started!');
		
		// 1. Парсинг контактов с добавлением в таблицу link и email с добавлением в таблицу email
		const bStep = await extractAllEmails();
		if(!bStep){res.json({ success: 'error!' });}

		console.log(7, 'Finished!');
		res.json({ success: 'success!' });
    } catch (error) {
		next(error);
    }
};



/* #######################################################
* Рассылка email
* /api/email
#################################################### */
export const sentEmailsMethod = async (req: Request, res: Response, next: NextFunction) => {
	try {
		console.log(7, 'Started!');

		// 1.Рассылка ⛔⛔ Аргуменит type взять из запросов
		await sentEmails();
 
		console.log(7, 'Finished!');
		res.json({ success: 'success!' });
	} catch (error) {
		next(error);
	}
 };



/* #######################################################
* Тестирование 
* /api/test
#################################################### */
export const testing = async (req: Request, res: Response, next: NextFunction) => {
	try {
		console.log(7, 'Started!');

		// Закомичиваю из-за всплывающего браузера хром

		// await openWebsite('https://2gis.ru/voronezh/search/%D0%A2%D0%B8%D0%BF%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D1%8F%20%D0%92%D0%BE%D1%80%D0%BE%D0%BD%D0%B5%D0%B6?m=39.187256%2C51.678165%2F10.64', twoGisAr.type);

		console.log(7, 'Finished!');
		res.json({ success: 'success!' });
	} catch (error) {
		next(error);
	}
 };



/* #######################################################
* Тестирование 
* /api/pesto
#################################################### */
export const emailExt = async (req: Request, res: Response, next: NextFunction) => {
	try {
		console.log(7, 'Started!');

		// Закомичиваю из-за всплывающего браузера хром

		// await emailsExtract();

		console.log(7, 'Finished!');
		res.json({ success: 'success!' });
	} catch (error) {
		next(error);
	}
 };



/* #######################################################
* Тестирование 
* /api/gis
#################################################### */
export const extractGis = async (req: Request, res: Response, next: NextFunction) => {
	try {
		console.log(7, 'Started!');

		await extractTwoGis(twoGisAr.type);

		console.log(7, 'Finished!');
		res.json({ success: 'success!' });
	} catch (error) {
		next(error);
	}
 };




