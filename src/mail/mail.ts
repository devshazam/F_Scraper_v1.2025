import { Resend } from "resend";
import {aTypeHtmlString, subjectsArray} from "./html-mail/aType";
import config from "../config/envConfig";


export const sendOfferToEmail = async (emailFrom: string ,key: string,email: string ,type: number) => {
	const resend = new Resend(key);
    const info = await resend.emails.send({
        from: emailFrom,
        to: email,
        subject: subjectsArray[type - 1],
        html: aTypeHtmlString[type - 1],
    });
    console.log(7, info)
    return info;
};

// Оповещение себе на почту
// export const sendNotification = async (sos: string ) => {
//     await resend.emails.send({
//         from: "info@kopi34.ru",
//         to: "devshazam@gmail.com",
//         subject: "Оповещение от бота ALF1",
//         html: `<p>Информирование: ${sos}</p>`,
//     });
// };
