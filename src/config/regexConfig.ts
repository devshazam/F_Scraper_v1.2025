// Emails
export function extractEmails(text: any) {
	const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
	return text.match(emailRegex) || [];
 }
// Emails
export function isEmails(text: any) {
	const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
	return emailRegex.test(text);
 }

//  Site
 export function isSite(text: any) {
	// const emailRegex = /^[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
	const emailRegex =/^[A-Za-z0-9.-]+\.[a-zа-яё]{2,3}$/;
	return emailRegex.test(text);
 }

 // Emails
export function extractContactLink(text: any) {
	const emailRegex = /href=".*?(\/[ck]onta[ck]t.*?)"/;
	return text.match(emailRegex) || [];
 }

