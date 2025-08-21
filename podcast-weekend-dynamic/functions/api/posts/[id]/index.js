import { json } from "../../utils.js";

export const onRequestGet = async ({ params, env }) => {
  const id = params.id;
  const row = await env.BLOG_DB.prepare(
    "SELECT id, title, header, image, content, created_at FROM posts WHERE id = ?1"
  ).bind(id).first();
  if (!row) return new Response("Not found", { status: 404 });
  return json(row);
};
