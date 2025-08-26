import config from './envConfig';

// 1. ОБЩИЕ КОНСТАНТЫ
export const blockedSites = [ 'google', 'facebook', 'twitter', 'linkedin', 'instagram', 'youtube', 'wikipedia', '2gis', 'tiktok', 'yandex', 'avito', 'zoon', 'yell', ]

// 2. Яндекс конфигурация:
export const yandexConfig = {
	"engine": "yandex",
	"api_key": config.apiKey,
	"text": "полиграфия волгоград",
	"lang": "ru",
	"p": "1",
	// локация
	"lr": "1",

	"yandex_domain": "yandex.ru",
	"device": "desktop"
}
export const yandexTotalPages = 20;


// 3. Конфигурация Гугл
// export const googleConfig = {
// 	engine: "google",
// 	api_key: process.env.API_KEY,
// 	// Заменить запрос и локацию
// 	q: "полиграфия волгоград",
// 	// #1 // q: "полиграфия", location: "Volgograd Oblast,Russia",
// 	// start: "1", // старт по умолчанию = 1
// 	num: "100",
// 	"location_requested": "Volgograd Oblast, Russia",
// 	"location_used": "Volgograd Oblast,Russia",
// 	// 	location: "Seattle-Tacoma, WA, Washington, United States",
// 	"google_domain": "google.ru",
// 	"hl": "ru",
// 	"gl": "ru",
// 	"device": "desktop"
// }


