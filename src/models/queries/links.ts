
import db from '../db';

export const createLink = db.prepare(`
INSERT OR IGNORE INTO links (link, request_id, check_contacts, type) 
VALUES (?, ?, ?, ?)
`);

export const markAsError = db.prepare(`
  UPDATE links SET error = ? WHERE id = ?
`);

export const checkContactsDone = db.prepare(`
  UPDATE links SET check_contacts = 1 WHERE id = ?
`);

export const markAsDone = db.prepare(`
  UPDATE links SET done = ? WHERE id = ?
`);

export const getFirstMatchedLink = db.prepare(`
  	SELECT * FROM links 
	WHERE request_id = ? AND done = 0 AND error = 0
	LIMIT 1
`);

export const getAllLinks = db.prepare(`
  	SELECT * FROM links WHERE request_id = ?
	`);


