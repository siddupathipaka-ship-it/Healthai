import { handleHealthCheck, type NodeRequestWithBody } from '../server/aiHandlers';
import type { ServerResponse } from 'node:http';

export default async function handler(req: NodeRequestWithBody, res: ServerResponse): Promise<void> {
  await handleHealthCheck(req, res);
}
