import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-code-improvements.ts';
import '@/ai/flows/refactor-code-with-chat.ts';
import '@/ai/flows/generate-frontend-code.ts';