import { Hono } from "hono";
import type { Env } from './core-utils';
import { 
  UserEntity, 
  ChatBoardEntity, 
  GlobalSettingsEntity, 
  RecyclingCardEntity, 
  ScanHistoryEntity,
  ForumPostEntity,
  ForumCommentEntity
} from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'CF Workers Demo' }}));
  // USERS
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    return ok(c, await UserEntity.create(c.env, { id: crypto.randomUUID(), name: name.trim() }));
  });
  // CHATS
  app.get('/api/chats', async (c) => {
    await ChatBoardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ChatBoardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/chats', async (c) => {
    const { title } = (await c.req.json()) as { title?: string };
    if (!title?.trim()) return bad(c, 'title required');
    const created = await ChatBoardEntity.create(c.env, { id: crypto.randomUUID(), title: title.trim(), messages: [] });
    return ok(c, { id: created.id, title: created.title });
  });
  // MESSAGES
  app.get('/api/chats/:chatId/messages', async (c) => {
    const chat = new ChatBoardEntity(c.env, c.req.param('chatId'));
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.listMessages());
  });
  app.post('/api/chats/:chatId/messages', async (c) => {
    const chatId = c.req.param('chatId');
    const { userId, text } = (await c.req.json()) as { userId?: string; text?: string };
    if (!isStr(userId) || !text?.trim()) return bad(c, 'userId and text required');
    const chat = new ChatBoardEntity(c.env, chatId);
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.sendMessage(userId, text.trim()));
  });
  // DELETE: Users
  app.delete('/api/users/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await UserEntity.delete(c.env, c.req.param('id')) }));
  app.post('/api/users/deleteMany', async (c) => {
    const { ids } = (await c.req.json()) as { ids?: string[] };
    const list = ids?.filter(isStr) ?? [];
    if (list.length === 0) return bad(c, 'ids required');
    return ok(c, { deletedCount: await UserEntity.deleteMany(c.env, list), ids: list });
  });
  // DELETE: Chats
  app.delete('/api/chats/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await ChatBoardEntity.delete(c.env, c.req.param('id')) }));
  app.post('/api/chats/deleteMany', async (c) => {
    const { ids } = (await c.req.json()) as { ids?: string[] };
    const list = ids?.filter(isStr) ?? [];
    if (list.length === 0) return bad(c, 'ids required');
    return ok(c, { deletedCount: await ChatBoardEntity.deleteMany(c.env, list), ids: list });
  });
  // GLOBAL SETTINGS
  app.get('/api/settings', async (c) => {
    // Singleton ID for global settings
    const settings = new GlobalSettingsEntity(c.env, 'main');
    return ok(c, await settings.getState());
  });
  app.post('/api/settings', async (c) => {
    const body = await c.req.json();
    const settings = new GlobalSettingsEntity(c.env, 'main');
    await settings.patch(body);
    return ok(c, await settings.getState());
  });
  // RECYCLING CREATIONS
  app.get('/api/creations', async (c) => {
    await RecyclingCardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await RecyclingCardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  // SCAN HISTORY
  app.get('/api/scan-history', async (c) => {
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ScanHistoryEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/scan-history', async (c) => {
    const body = await c.req.json();
    // In a real app, validate body with Zod here
    const id = crypto.randomUUID();
    const scan = await ScanHistoryEntity.create(c.env, { ...body, id, timestamp: Date.now() });
    return ok(c, scan);
  });
  // FORUM POSTS
  app.get('/api/forum/posts', async (c) => {
    await ForumPostEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ForumPostEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    // Sort by newest first (in memory for demo, real app would use index)
    page.items.sort((a, b) => b.createdAt - a.createdAt);
    return ok(c, page.items);
  });
  app.post('/api/forum/posts', async (c) => {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const post = await ForumPostEntity.create(c.env, { 
      ...body, 
      id, 
      createdAt: Date.now(),
      upvotes: 0,
      views: 0,
      replyCount: 0
    });
    return ok(c, post);
  });
  // FORUM COMMENTS
  app.get('/api/forum/posts/:id/comments', async (c) => {
    const postId = c.req.param('id');
    // Inefficient list-all-and-filter for demo purposes
    // Real app would use a secondary index or store comments in the post DO
    const { items } = await ForumCommentEntity.list(c.env, null, 100);
    const comments = items.filter(comment => comment.postId === postId);
    comments.sort((a, b) => a.createdAt - b.createdAt);
    return ok(c, comments);
  });
  app.post('/api/forum/posts/:id/comments', async (c) => {
    const postId = c.req.param('id');
    const body = await c.req.json();
    const id = crypto.randomUUID();
    // Create comment
    const comment = await ForumCommentEntity.create(c.env, {
      ...body,
      id,
      postId,
      createdAt: Date.now()
    });
    // Update reply count on post
    const post = new ForumPostEntity(c.env, postId);
    if (await post.exists()) {
      await post.mutate(s => ({ ...s, replyCount: (s.replyCount || 0) + 1 }));
    }
    return ok(c, comment);
  });
}