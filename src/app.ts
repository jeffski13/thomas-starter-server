import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import packageJson from '../package.json' with { type: 'json' };

export const app: Express = express();

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.use((req: Request, _res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString().slice(0, 16);
  const lineCount = Array.isArray(req.body) ? req.body.length : 0;
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl} - ${lineCount} line(s)`);
  next();
});

app.get('/secret', (req: Request, res: Response) => {
  res.send(Math.random() < 0.5 ? "olo refrigidigerators " : "wah wah");
});
app.get('/washer', (req: Request, res: Response) => {
  res.send(" insanateal washashing machinies");
});

app.use('/furiganaTransformation', (req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', 'https://jeff.ski');
  res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});