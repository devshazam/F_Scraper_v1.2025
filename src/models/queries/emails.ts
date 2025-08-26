
import db from '../db';


export const createEmail = db.prepare(`
	INSERT OR IGNORE INTO emails (email, link_id,type) 
	VALUES (?, ?,?)
	`);

export const getAllEmails = db.prepare(`
	SELECT * FROM emails WHERE num_sent = ?
	LIMIT ?
`);

export const markAsSent = db.prepare(`
	UPDATE emails SET num_sent = 1 WHERE id = ?
   `);


