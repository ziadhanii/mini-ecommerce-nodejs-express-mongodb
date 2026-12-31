import { app, startServer } from '../src/index';

let ready: Promise<void> | null = null;

export default async function handler(req: any, res: any) {
  if (!ready) {
    ready = startServer();
  }
  await ready;
  app(req, res);
}
