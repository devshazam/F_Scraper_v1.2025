import { Router } from 'express';
import {extractAllEmailsMethod,getSearchResultsMethod,init ,sentEmailsMethod, testing, emailExt, extractGis} from '../controllers/mainController';

const router = Router();

router.get('/init', init);
router.get('/search', getSearchResultsMethod);
router.get('/extract', extractAllEmailsMethod);
router.get('/email', sentEmailsMethod);
router.get('/test', testing);
router.get('/pesto', emailExt);
router.get('/gis', extractGis);


export default router;
