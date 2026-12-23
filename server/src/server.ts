import 'dotenv/config';
import { app } from './app.js';

const port = Number(process.env.PORT ?? 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');

app.listen(port, () => console.info(`KrishiHaat API listening on port ${port}`));
