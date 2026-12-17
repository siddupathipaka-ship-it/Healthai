import { handleChatRequest, type NodeRequestWithBody } from '../server/aiHandlers';
import type { ServerResponse } from 'node:http';

export default async function handler(req: NodeRequestWithBody, res: ServerResponse): Promise<void> {
  await handleChatRequest(req, res);
}
