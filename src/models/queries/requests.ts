import db from '../db';

export const createRequest = db.prepare(`
  INSERT INTO requests (request,type)
  VALUES (?,?)
`);

export const getRequest = db.prepare(`
	SELECT * FROM requests WHERE link_collected = ? AND email_collected = ?
	LIMIT 1
`);

export const markAsLinkCollected = db.prepare(`
	UPDATE requests SET link_collected = ? WHERE id = ?
   `);
   
export const markAsEmailCollected = db.prepare(`
	UPDATE requests SET email_collected = 1 WHERE id = ?
   `);



