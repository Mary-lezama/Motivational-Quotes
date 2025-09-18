import { Router } from 'express';

import {
    getAllQuotes,
    getQuoteById,
    createQuote,
    updateQuote,
    deleteQuote
} from '../controllers/quotes-controller';

import { validateQuotes } from '../middlewares/validate-middleware';

const router: Router = Router();

router.get('/', getAllQuotes);

router.get('/:id', getQuoteById);

router.post('/', validateQuotes, createQuote);

router.patch('/:id', updateQuote, validateQuotes);

router.delete('/:id', deleteQuote);

export default router;
