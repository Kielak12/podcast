import { json, isAuthorized, unauthorized } from "../../utils.js";

export const onRequestGet = async ({ env }) => {
  const { results } = await env.BLOG_DB.prepare(
    "SELECT id, title, header, image, created_at FROM posts ORDER BY created_at DESC LIMIT 100"
  ).all();
  return json({ items: results });
};

export const onRequestPost = async ({ request, env }) => {
  if (!isAuthorized(request, env)) return unauthorized();
  const body = await request.json();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  // Basic sanitization server-side: strip style= attributes (to keep fonts/sizes consistent)
  function stripStyles(html) {
    return html.replace(/\sstyle=(".*?"|'.*?')/g, '');
  }
  const content = stripStyles((body.content || '').toString());
  await env.BLOG_DB.prepare(
    "INSERT INTO posts (id, title, header, image, content, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)"
  ).bind(id, body.title || '', body.header || '', body.image || '', content, now).run();
  return json({ ok: true, id });
};
