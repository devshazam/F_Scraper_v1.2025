// const { Builder } = require('selenium-webdriver');
import { Builder, By, Key, until  } from 'selenium-webdriver';
const driver = new Builder().forBrowser('chrome').build();
import { PrismaClient } from '@prisma/client'
import { isEmails, isSite } from '../../config/regexConfig';

const prisma = new PrismaClient()

// 
export async function openWebsite(url: string, type : number) {
  try {

	function timeout(ms: number) {
		return new Promise(resolve => setTimeout(resolve, ms));
	 }


	//  1. открытие сайта
	await driver.get(url);

	for(let q = 2; q < 400; q++){
		console.log('>>>Счет:', q )
	
			// 2. ожидание загрузки элемента
			await driver.wait(until.elementLocated(By.className('_awwm2v')));

			// 2. выбераем элементы с сылками на фирмы
			const elements = await driver.findElements(By.css('._1kf6gff ._1rehek'));
			for(let e of elements) {
				
				const link = (await e.getAttribute("href")).split('?')[0];
				if(/firm/.test(link)){
		console.log('>>>Ссылка:', link);
					// Creating a new record
					try{
						await prisma.firm.create({
							data:{link, type}
						})
					}catch(e){
		console.log(404, e);
					}
				}
			}

			
			// 3. Прокрутка элемента до пагинайции
			const iframe = await driver.findElement(By.css('._z72pvu ._1rkbbi0x'));
			await driver.executeScript("document.querySelector('._z72pvu ._1rkbbi0x').scrollTop = 10000");

			// 3.1. Ожидание рендеринга
			await timeout(1000);


			// 4. Переход на следеющую страницу
			const pages = await driver.findElements(By.css('._1x4k6z7 ._12164l30'));
			
			for(let i of pages) {
		console.log('>>>Страница:', await i.getText());
				if(await i.getText() === String(q) ) { 
					i.click();
				}
			}

			// 4.1. Ожидание рендеринга	
			await timeout(1000);
	}


		
		// driver.close();

    console.log('Website opened successfully!');
  } catch (error) {
    console.error('Failed to open website:', error);
  } finally {
    await driver.quit();
  }
}
// 



export async function emailsExtract() {
  try {

	function timeout(ms: number) {
		return new Promise(resolve => setTimeout(resolve, ms));
	 }


	 for(let i = 0; i < 1000000; i++ ){
		 let flagEmail = false;
		 //   1. получение ссылки
		 const firmUrl = await prisma.firm.findFirst({ where: { done: 0 } })
		//  const firmUrl = await prisma.firm.findUnique({ where: { id: 30, }, });

console.log(12, firmUrl)
		//  1. открытие сайта
		if (firmUrl){
			await driver.get(firmUrl.link);
	
	
				// console.log(1)
				
						// 2. ожидание загрузки элемента
						await driver.wait(until.elementLocated(By.className('_8sgdp4 ')));
				// console.log(2)

						// 3. Прокрутка 
						const iframe = await driver.findElement(By.css('._1667t0u ._1rkbbi0x'));
						await driver.executeScript("document.querySelector('._1667t0u ._1rkbbi0x').scrollTop = 10000");
				// console.log(3)
						await timeout(500);
				// console.log(4)
						// 4. Получение emailov
						// const elements = await driver.findElements(By.css('._8sgdp4 a._2lcm958'));
						const elements = await driver.findElements(By.css('._8sgdp4 ._49kxlr div'));

				
				console.log(5, elements.length)

						for(let e of elements) {
							// console.log(393, await e.getAttribute("innerText"))

							const link = await e.getAttribute("innerText");
					// console.log(144, link)
							if(isEmails(link)){
					console.log(143, link)
								flagEmail = true;
								try{
									await prisma.email.create({ data: { email: link, type: firmUrl.type }})

								}catch(e){
									console.log(404)
								}
								
							}
						if(!flagEmail && isSite(link)){
							console.log(142, link)
										flagEmail = true;
										try{
											await prisma.site.create({ data: { url: link, type: firmUrl.type }})
		
										}catch(e){
											console.log(402)
										}
										
									}

						}
						try{

							await prisma.firm.update({where: {id: firmUrl.id }, data: { done: 1 }})

						}catch(e){
							console.log(403)
						}
		}
	}

		
		
		// if(!flagEmail){
		// 	const elements = await driver.findElements(By.css('._8sgdp4 ._1rehek'));
		// 	console.log(12, )
		// 	for(let e of elements) {
		// 		const link = await e.getText();
		// 		console.log(123, e)
		// 		if(isEmails(link)){
		// 			flagEmail = true;
		// 			try{
						
		// 				await prisma.email.create({ data: { email: link }})
		// 			}catch(e){
		// 				console.log(404)
		// 			}
					
		// 		}
		// 	}
		// }
		
	// }
		//  }
		// 3. Прокрутка элемента до пагинайции

	// 		// 3.1. Ожидание рендеринга
	// 		await timeout(1000);


	// 		// 4. Переход на следеющую страницу
	// 		const pages = await driver.findElements(By.css('._1x4k6z7 ._12164l30'));
			
	// 		for(let i of pages) {
	// 	console.log('>>>Страница:', await i.getText());
	// 			if(await i.getText() === String(q) ) { 
	// 				i.click();
	// 			}
	// 		}

	// 		// 4.1. Ожидание рендеринга	
	// 		await timeout(1000);
	// }


		
		// driver.close();

    console.log('Website opened successfully!');
  } catch (error) {
    console.error('Failed to open website:', error);
  } finally {
    await driver.quit();
  }
}



