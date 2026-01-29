import { Router } from 'express';

import { generateResume, getResumeLink } from '../controllers/resume.controller';
import { validateRequest } from '../middleware/validateRequest';
import { resumeRequestSchema } from '../schemas/resume.schema';

const router = Router();

router.post('/generate-resume', validateRequest(resumeRequestSchema), generateResume);
router.get('/resume/:userId', getResumeLink);

export default router;
